import isEmail from "validator/lib/isEmail";

export const emailController = (email) => {
  const error = {};
  if (!isEmail(email?.trim())) {
    error.invalidEmail = "Adresse email invalide";
  }
  return error;
};
