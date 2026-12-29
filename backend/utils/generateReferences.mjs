import crypto from 'crypto'

const generateTeacherReference = () => {
    return `PAU-TX-${crypto.randomBytes(8).toString('hex')}`
}

const generateParentReference = () => {
    return `PAU-PT-${crypto.randomBytes(8).toString('hex')}`
}

const generateStudentReference = () => {
    return `PAU-ST-${crypto.randomBytes(8).toString('hex')}`
}

const generateClassReference = () => {
    return `PAU-CS-${crypto.randomBytes(8).toString('hex')}`
}

export {generateTeacherReference, generateParentReference, generateStudentReference, generateClassReference}