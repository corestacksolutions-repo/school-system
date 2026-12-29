import { v2 as cloudinary } from 'cloudinary'
import { generateClassReference, generateParentReference, generateStudentReference, generateTeacherReference } from '../utils/generateReferences.mjs'
import jwt from 'jsonwebtoken'
// import upload from '../middlewares/multer.mjs'
import validator from "validator";
import bcrypt from "bcrypt";
import crypto from "crypto";
import fs from "fs/promises";

import teacherModel from "../models/teacherModel.mjs";
import parentModel from "../models/parentModel.mjs";
import studentModel from "../models/studentModel.mjs";
import classModel from "../models/classModel.mjs";


const addTeacher = async (req, res) => {
    console.log("\n========== ADD TEACHER REQUEST ==========");

    let profileImagePath = null;
    let idImagePath = null;

    let profileUpload = null;
    let idUpload = null;

    try {
        const {
            name,
            email,
            password,
            phone,
            gender,
            dob,
            dateJoined,
            district,
            traditionalAuthority,
            village,
            assignedClasses,
            assignedSubjects
        } = req.body;

        console.log(`The add teacher endpoint has been hit`)

        // 1. Retrieve uploaded files
        const profileImageFile = req.files?.profileimage?.[0];
        const idImageFile = req.files?.idimage?.[0];

        profileImagePath = profileImageFile?.path || null;
        idImagePath = idImageFile?.path || null;

        // 2. Log received information safely
        console.log("Received teacher details:", {
            name,
            email,
            phone,
            gender,
            dob,
            dateJoined,
            district,
            traditionalAuthority,
            village,
            assignedClasses,
            assignedSubjects,
            profileImageReceived: Boolean(profileImageFile),
            idImageReceived: Boolean(idImageFile)
        });

        // 3. Validate required fields
        if (
            !name?.trim() ||
            !email?.trim() ||
            !phone?.trim() ||
            !gender ||
            !dob ||
            !dateJoined ||
            !district?.trim() ||
            !traditionalAuthority?.trim() ||
            !village?.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required teacher details."
            });
        }

        // 4. Validate email
        if (!validator.isEmail(email)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        // 5. Check whether the teacher already exists
        const existingTeacher = await teacherModel.findOne({
            email: normalizedEmail
        });

        if (existingTeacher) {
            return res.status(409).json({
                success: false,
                message: "A teacher with this email address already exists."
            });
        }

        // 6. Validate uploaded files
        if (!profileImageFile || !idImageFile) {
            return res.status(400).json({
                success: false,
                message: "Please upload both the profile picture and national ID."
            });
        }

        const allowedMimeTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        const files = [profileImageFile, idImageFile];

        for (const file of files) {
            if (!allowedMimeTypes.includes(file.mimetype)) {
                return res.status(400).json({
                    success: false,
                    message: "Only JPEG, PNG and WEBP images are allowed."
                });
            }

            if (!file.path) {
                return res.status(400).json({
                    success: false,
                    message: "An uploaded file is missing its temporary storage path."
                });
            }

            // Maximum 5 MB per image
            if (file.size > 5 * 1024 * 1024) {
                return res.status(400).json({
                    success: false,
                    message: "Each uploaded image must be 5 MB or smaller."
                });
            }
        }

        // 7. Parse assigned classes and subjects
        let parsedClasses;
        let parsedSubjects;

        try {
            parsedClasses = JSON.parse(assignedClasses);
            parsedSubjects = JSON.parse(assignedSubjects);
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: "Assigned classes and subjects must contain valid JSON arrays."
            });
        }

        if (
            !Array.isArray(parsedClasses) ||
            !Array.isArray(parsedSubjects)
        ) {
            return res.status(400).json({
                success: false,
                message: "Assigned classes and subjects must be arrays."
            });
        }

        if (
            parsedClasses.length === 0 ||
            parsedSubjects.length === 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Please assign at least one class and one subject."
            });
        }

        if (
            parsedClasses.some(item => typeof item !== "string" || !item.trim()) ||
            parsedSubjects.some(item => typeof item !== "string" || !item.trim())
        ) {
            return res.status(400).json({
                success: false,
                message: "Class and subject selections contain invalid values."
            });
        }

        // Remove duplicates and trim values
        parsedClasses = [...new Set(parsedClasses.map(item => item.trim()))];
        parsedSubjects = [...new Set(parsedSubjects.map(item => item.trim()))];

        // 8. Validate dates
        const dateOfBirth = new Date(dob);
        const joiningDate = new Date(dateJoined);

        if (
            Number.isNaN(dateOfBirth.getTime()) ||
            Number.isNaN(joiningDate.getTime())
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid dates."
            });
        }

        if (dateOfBirth >= new Date()) {
            return res.status(400).json({
                success: false,
                message: "Date of birth must be in the past."
            });
        }

        if (joiningDate > new Date()) {
            return res.status(400).json({
                success: false,
                message: "Date joined school cannot be in the future."
            });
        }

        // 9. Generate and hash a temporary password
        // const temporaryPassword = crypto.randomBytes(12).toString("base64url");

        const salt = await bcrypt.genSalt(10);

        const hashedPassword = await bcrypt.hash(
            password,
            salt
        );

        const teacherUID = generateTeacherReference()

        // 10. Upload profile picture to Cloudinary
        console.log("\n========== UPLOADING PROFILE IMAGE ==========");

        profileUpload = await cloudinary.uploader.upload(
            profileImageFile.path,
            {
                resource_type: "image",
                // folder: "lunta/teachers/profiles"
            }
        );

        console.log("Profile image uploaded successfully.");

        // 11. Upload national ID to Cloudinary
        console.log("\n========== UPLOADING NATIONAL ID ==========");

        idUpload = await cloudinary.uploader.upload(
            idImageFile.path,
            {
                resource_type: "image",
                // folder: "lunta/teachers/identification"
            }
        );

        console.log("National ID uploaded successfully.");

        // 12. Prepare teacher record
        const teacherData = {
            name: name.trim(),
            email: normalizedEmail,
            phone: phone.trim(),
            gender,
            dob: dateOfBirth,
            dateJoined: joiningDate,
            district: district.trim(),
            traditionalAuthority: traditionalAuthority.trim(),
            village: village.trim(),

            assignedClasses: parsedClasses,
            assignedSubjects: parsedSubjects,

            profileimage: profileUpload.secure_url,
            idimage: idUpload.secure_url,

            hashedPassword,

            teacherUID
        };

        // 13. Save teacher to MongoDB
        const newTeacher = new teacherModel(teacherData);

        await newTeacher.save();

        console.log("Teacher saved successfully.");

        // 14. Return success response
        return res.json({
            success: true,
            message: `Teacher successfully added.`
        })

    } catch (error) {
        console.error("\n========== ADD TEACHER FAILED ==========");
        console.error("Error:", error.message);

        // If the second upload or database save fails,
        // remove any successfully uploaded Cloudinary images.
        const uploadedImages = [profileUpload, idUpload].filter(Boolean);

        for (const uploadedImage of uploadedImages) {
            try {
                await cloudinary.uploader.destroy(uploadedImage.public_id);
            } catch (cleanupError) {
                console.error(
                    "Cloudinary cleanup failed:",
                    cleanupError.message
                );
            }
        }

        return res.status(500).json({
            success: false,
            message: "Failed to register teacher.",
            error: error.message
        });

    } finally {
        // 15. Remove temporary files from local storage
        const temporaryFiles = [profileImagePath, idImagePath].filter(Boolean);

        for (const filePath of temporaryFiles) {
            try {
                await fs.unlink(filePath);
            } catch (cleanupError) {
                console.error(
                    "Temporary file cleanup failed:",
                    cleanupError.message
                );
            }
        }
    }
};

const addParent = async (req, res) => {
  let profileUpload;
  let idUpload;

  const uploadedFiles = [];

  try {
    const {
      name,
      email,
      password,
      phone,
      gender,
      dob,
      relationshipType,
      district,
      traditionalAuthority,
      village,
    } = req.body;


    console.log(`The add parent endpoint hit`)
    // Parse children array sent through FormData
    let children;

    try {
      children = JSON.parse(req.body.children || "[]");
      console.log(children)
    } catch {
      return res.status(400).json({
        success: false,
        message: "Invalid children data.",
      });
    }

    const profileFile = req.files?.profileimage?.[0];
    const idFile = req.files?.idimage?.[0];

    console.log(profileFile, idFile)

    console.log(
        name,
      email,
      password,
      phone,
      gender,
      dob,
      relationshipType,
      district,
      traditionalAuthority,
      village,
    )

    // Required fields validation
    if (
      !name ||
      !email ||
      !password ||
      !phone ||
      !dob ||
      !relationshipType ||
      !district ||
      !traditionalAuthority ||
      !village
    ) {
        console.log("Please provide all required parent details.")
      return res.status(400).json({
        success: false,
        message: "Please provide all required parent details.",
      });
    }

    if (!profileFile || !idFile) {
        console.log("Both profile picture and national ID are required.")
      return res.status(400).json({
        success: false,
        message: "Both profile picture and national ID are required.",
      });
    }

    if (!validator.isEmail(email)) {
        console.log("Please provide a valid email address.")
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    if (password.length < 8) {
        console.log("Password must contain at least 8 characters.")
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters.",
      });
    }

    if (!Array.isArray(children) || children.length === 0) {
        console.log("At least one child must be provided.")
      return res.status(400).json({
        success: false,
        message: "At least one child must be provided.",
      });
    }

    const cleanChildren = children
      .filter((child) => typeof child === "string")
      .map((child) => child.trim())
      .filter(Boolean);

      console.log(`cleanChildren: `, cleanChildren)

    if (cleanChildren.length === 0) {
        console.log("Please provide valid child names.")
      return res.status(400).json({
        success: false,
        message: "Please provide valid child names.",
      });
    }

    const validRelationships = ["Parent", "Guardian", "Other"];

    if (!validRelationships.includes(relationshipType)) {
        console.log("Invalid relationship type.")
      return res.status(400).json({
        success: false,
        message: "Invalid relationship type.",
      });
    }

    const validGenders = ["Male", "Female"];

    if (gender && !validGenders.includes(gender)) {
        console.log("Invalid gender selected.")
      return res.status(400).json({
        success: false,
        message: "Invalid gender selected.",
      });
    }

    const birthDate = new Date(dob);

    if (Number.isNaN(birthDate.getTime())) {
        console.log("Invalid date of birth.")
      return res.status(400).json({
        success: false,
        message: "Invalid date of birth.",
      });
    }

    // Check whether email already exists
    const existingParent = await parentModel.findOne({
      email: email.trim().toLowerCase(),
    });

    if (existingParent) {
        console.log("A parent account with this email already exists.")
      return res.status(409).json({
        success: false,
        message: "A parent account with this email already exists.",
      });
    }

    const salt = await bcrypt.genSalt(10);

        const hashedPassword = await bcrypt.hash(
            password,
            salt
        );

        console.log(hashedPassword)

        const parentUID = generateParentReference()

    // Upload profile picture
    profileUpload = await cloudinary.uploader.upload(
      profileFile.path,
      {
        // folder: "lunta/parents/profiles",
        resource_type: "image",
      }
    );

    uploadedFiles.push({
      public_id: profileUpload.public_id,
      resource_type: "image",
    });

    // Upload national ID
    idUpload = await cloudinary.uploader.upload(
      idFile.path,
      {
        // folder: "lunta/parents/identification",
        resource_type: "image",
      }
    );

    uploadedFiles.push({
      public_id: idUpload.public_id,
      resource_type: "image",
    });

    console.log(`Profileupload: `, profileUpload)
    console.log(`idUpload: `, idUpload)
    // Create parent
    const newParent = new parentModel({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: undefined,
      phone: phone.trim(),
      gender: gender || "Not Selected",
      dob: birthDate,
      hashedPassword,
      profileimage: profileUpload.secure_url,
      idimage: idUpload.secure_url,
      district: district.trim(),
      traditionalAuthority: traditionalAuthority.trim(),
      village: village.trim(),
      relationshipType,
      children: cleanChildren,
      parentUID
    });

    await newParent.save();

    return res.status(201).json({
      success: true,
      message: "Parent registered successfully.",
      parent: {
        id: newParent._id,
        name: newParent.name,
        email: newParent.email,
        children: newParent.children,
      },
    });
  } catch (error) {
    console.error("Add parent error:", error);

    // Remove uploaded Cloudinary files if registration fails
    for (const file of uploadedFiles) {
      try {
        await cloudinary.uploader.destroy(file.public_id, {
          resource_type: file.resource_type,
        });
      } catch (cleanupError) {
        console.error("Cloudinary cleanup error:", cleanupError);
      }
    }

    return res.status(500).json({
      success: false,
      message: "Unable to register parent. Please try again.",
    });
  } finally {
    // Delete temporary local files
    const files = [
      req.files?.profileimage?.[0]?.path,
      req.files?.idimage?.[0]?.path,
    ].filter(Boolean);

    await Promise.all(
      files.map((filePath) =>
        fs.unlink(filePath).catch((error) => {
          if (error.code !== "ENOENT") {
            console.error("Temporary file cleanup error:", error);
          }
        })
      )
    );
  }
};

const addStudent = async (req, res) => {
  let uploadedImagePublicId = null;

  try {
    const {
      name,
      email,
      password,
      gender,
      dob,
      admissionYear,
      className,
    } = req.body;

    // Parse multipart JSON fields
    let subjects;
    let parent;
    let residence;
    let accommodation;

    try {
      subjects = JSON.parse(req.body.subjects || "[]");
      parent = JSON.parse(req.body.parent || "{}");
      residence = JSON.parse(req.body.residence || "{}");
      accommodation = JSON.parse(req.body.accommodation || "{}");
    } catch {
      return res.status(400).json({
        success: false,
        message: "Invalid form data. Please check the submitted information.",
      });
    }

    const imageFile = req.files?.image?.[0];

    // Required field validation
    if (
      !name?.trim() ||
      !email?.trim() ||
      !password ||
      !gender ||
      !dob ||
      !admissionYear ||
      !className
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required student information.",
      });
    }

    if (!validator.isEmail(email.trim())) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid student email address.",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters.",
      });
    }

    if (!["Male", "Female"].includes(gender)) {
      return res.status(400).json({
        success: false,
        message: "Invalid gender selection.",
      });
    }

    const parsedDob = new Date(dob);

    if (Number.isNaN(parsedDob.getTime()) || parsedDob > new Date()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid date of birth.",
      });
    }

    const parsedAdmissionYear = Number(admissionYear);

    if (
      !Number.isInteger(parsedAdmissionYear) ||
      parsedAdmissionYear < 2000 ||
      parsedAdmissionYear > 2100
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid admission year.",
      });
    }

    if (!Array.isArray(subjects) || subjects.length < 6) {
      return res.status(400).json({
        success: false,
        message: "A student must select at least 6 subjects.",
      });
    }

    if (
      !parent.name?.trim() ||
      !parent.phone?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Parent or guardian name and contact number are required.",
      });
    }

    if (
      parent.email?.trim() &&
      !validator.isEmail(parent.email.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid parent email address.",
      });
    }

    if (!["Day Scholar", "Boarding"].includes(accommodation.type)) {
      return res.status(400).json({
        success: false,
        message: "Invalid accommodation type.",
      });
    }

    if (
      accommodation.type === "Boarding" &&
      (!accommodation.hostel?.trim() ||
        !accommodation.roomNumber?.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Hostel and room number are required for boarding students.",
      });
    }

    if (!imageFile) {
      return res.status(400).json({
        success: false,
        message: "Please upload a student photograph.",
      });
    }

    // Check for an existing student account
    const existingStudent = await studentModel.findOne({
      email: email.trim().toLowerCase(),
    });

    if (existingStudent) {
      return res.status(409).json({
        success: false,
        message: "A student account with this email already exists.",
      });
    }

    // Hash student password
const salt = await bcrypt.genSalt(10);

        const hashedPassword = await bcrypt.hash(
            password,
            salt
        );

        const studentUID = generateStudentReference()


    // Upload student photograph to Cloudinary
    const imageUpload = await cloudinary.uploader.upload(
      imageFile.path,
      {
        // folder: "lunta/students/profiles",
        resource_type: "image",
      }
    );

    uploadedImagePublicId = imageUpload.public_id;

    // Create student record
    const newStudent = new studentModel({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      hashedPassword,
      studentUID,
      gender,
      dob: parsedDob,
      admissionYear: parsedAdmissionYear,
      className: className.trim(),
      subjects: [...new Set(subjects.map((subject) => String(subject).trim()))],
      profileimage: imageUpload.secure_url,

      parent: {
        name: parent.name.trim(),
        phone: parent.phone.trim(),
        email: parent.email?.trim().toLowerCase() || "",
      },

      residence: {
        address: residence.address?.trim() || "",
        homeDistrict: residence.homeDistrict?.trim() || "",
        homeVillage: residence.homeVillage?.trim() || "",
      },

      accommodation: {
        type: accommodation.type,
        hostel:
          accommodation.type === "Boarding"
            ? accommodation.hostel.trim()
            : "",
        roomNumber:
          accommodation.type === "Boarding"
            ? accommodation.roomNumber.trim()
            : "",
      },
    });

    await newStudent.save();

    return res.status(201).json({
      success: true,
      message: "Student enrolled successfully.",
      student: {
        id: newStudent._id,
        name: newStudent.name,
        email: newStudent.email,
        className: newStudent.className,
        admissionYear: newStudent.admissionYear,
      },
    });
  } catch (error) {
    console.error("Add student error:", error);

    // Remove uploaded Cloudinary image if database operation fails
    if (uploadedImagePublicId) {
      try {
        await cloudinary.uploader.destroy(uploadedImagePublicId);
      } catch (cloudinaryError) {
        console.error(
          "Cloudinary cleanup error:",
          cloudinaryError
        );
      }
    }

    // Handle duplicate email race condition
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "A student account with this email already exists.",
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to enrol student.",
    });
  } finally {
    // Remove temporary uploaded file from server
    if (req.files?.image?.[0]?.path) {
      try {
        await fs.unlink(req.files.image[0].path);
      } catch (fileError) {
        if (fileError.code !== "ENOENT") {
          console.error("Temporary file cleanup error:", fileError);
        }
      }
    }
  }
};

const addClass = async (req, res) => {
  try {
    const { schoolLevel, className, subjects } = req.body;

    // Validate required fields
    if (!schoolLevel || !className || !Array.isArray(subjects)) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required class information.",
      });
    }

    // Validate school level
    if (!["Primary", "Secondary"].includes(schoolLevel)) {
      return res.status(400).json({
        success: false,
        message: "Invalid school level selected.",
      });
    }

    // Generate valid class names for the selected school level
    const validClassNames =
      schoolLevel === "Primary"
        ? Array.from({ length: 8 }, (_, i) => `Standard ${i + 1}`)
        : Array.from({ length: 4 }, (_, i) => `Form ${i + 1}`);

    if (!validClassNames.includes(className.trim())) {
      return res.status(400).json({
        success: false,
        message: "The selected class does not belong to this school level.",
      });
    }

    // Validate subjects
    const cleanSubjects = [
      ...new Set(
        subjects
          .filter((subject) => typeof subject === "string")
          .map((subject) => subject.trim())
          .filter(Boolean)
      ),
    ];

    if (cleanSubjects.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please select at least one subject.",
      });
    }

    // Check whether class already exists
    const existingClass = await classModel.findOne({
      schoolLevel,
      className: className.trim(),
    });

    if (existingClass) {
      return res.status(409).json({
        success: false,
        message: `${className} already exists under ${schoolLevel} School.`,
      });
    }

    const classUID = generateClassReference()

    // Create class
    const newClass = new classModel({
        classUID,
      schoolLevel,
      className: className.trim(),
      subjects: cleanSubjects,
    });

    await newClass.save();

    return res.status(201).json({
      success: true,
      message: `${className} created successfully.`,
      class: {
        id: newClass._id,
        schoolLevel: newClass.schoolLevel,
        className: newClass.className,
        subjects: newClass.subjects,
        createdAt: newClass.createdAt,
      },
    });
  } catch (error) {
    console.error("Add class error:", error);

    // Handle duplicate index errors
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This class already exists.",
      });
    }

    // Handle Mongoose validation errors
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to create class.",
    });
  }
};

const adminLogin = async (req, res) => {
    try {
        console.log(req.body)
        console.log(`Login endpoint hit`)
        const {
            email,
            password
        } = req.body

        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD ) {
            const token = jwt.sign(email + password, process.env.JWT_SECRET_KEY)

            return res.json({
                success: true,
                token
            })
        }else{
            return res.json({
                success: false,
                message: "Invalid credential. Try again"
            })
        }
    } catch (error) {
        res.json({
            success: false,
            message: error.message
        })
    }
}

const getAllTeachers = async (req, res) => {
    try {
        console.log(`Fetching all available teachers`)

        const teachers = await teacherModel.find({removed: false}).select('-hashedPassword')
        res.json({
            success: true,
            teachers
        })
    } catch (error) {
        console.log(error)
        res.json({
            success: false,
            message: error.message
        })
    }
}

const getAllParents = async (req, res) => {
    try {
        console.log(`Fetching all available parents`)

        const parents = await parentModel.find({removed: false}).select('-hashedPassword')
        res.json({
            success: true,
            parents
        })
    } catch (error) {
        console.log(error)
        res.json({
            success: false,
            message: error.message
        })
    }
}

const getAllStudents = async (req, res) => {
    try {
        console.log(`Fetching all available students`)

        const students = await studentModel.find({removed: false}).select('-hashedPassword')
        res.json({
            success: true,
            students
        })
    } catch (error) {
        console.log(error)
        res.json({
            success: false,
            message: error.message
        })
    }
}

const getAllClasses = async (req, res) => {
    try {
        
        const classes = await classModel.find({removed: false})

        res.json({
            success: true,
            classes
        })

    } catch (error) {
        return res.json({
            success: false,
            message: error.message
        })
    }
}

const adminRemoveEntry = async (req, res) => {
    try {
        const { id, type } = req.body;

        if (!id || !type) {
            return res.status(400).json({
                success: false,
                message: "Record ID and type are required."
            });
        }

        const models = {
            teacher: teacherModel,
            parent: parentModel,
            student: studentModel,
            class: classModel
        };

        const selectedModel = models[type];
        console.log(`Logging the selected model: `, selectedModel)

        if (!selectedModel) {
            return res.status(400).json({
                success: false,
                message: "Invalid record type."
            });
        }

        const updatedEntry = await selectedModel.findOneAndUpdate(
            {
                _id: id,
                removed: false
            },
            {
                $set: { removed: true }
            },
            {
                new: true
            }
        );

        if (!updatedEntry) {
            return res.status(404).json({
                success: false,
                message: "Record not found or has already been removed."
            });
        }

        return res.json({
            success: true,
            message: `${type} removed successfully.`
        });

    } catch (error) {
        console.error("Remove entry error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to remove this record."
        });
    }
};



export { adminLogin, addTeacher, addParent, addStudent, addClass, getAllTeachers, getAllParents, getAllStudents, getAllClasses, adminRemoveEntry }