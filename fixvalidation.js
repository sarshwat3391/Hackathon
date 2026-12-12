function register(name, email) {

    if (name.trim() === "") {
        return "Name is required";
    }

    if (email.trim() === "") {
        return "Email is required";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return "Invalid email";
    }

    return "Registration successful";
}

if (typeof module !== "undefined") {
    module.exports = register;
}
