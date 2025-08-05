import * as yup from 'yup';

export const UserCreationValidation = yup.object().shape({
    name: yup.string().required('Name is required').max(60, 'Name must be at most 60 characters long'),
    email: yup.string().required('Email is required').email('Email must be a valid email'),
    password: yup.string().required('Password is required').min(6, 'Password must be at least 6 characters long'),
})

export const UserLoginValidation = yup.object().shape({
    email: yup.string().required('Email is Required'),
    password: yup.string().required('Password is Required')
})