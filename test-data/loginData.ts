export const loginData = {

    validUser: {
        username: process.env.TEST_USERNAME!,
        password: process.env.TEST_PASSWORD!,
    },

    invalidUser: {
        username: process.env.TEST_USERNAME!,
        password: "WrongPassword123",
    },

    emptyUser: {
        username: "",
        password: "",
    }

};