// Demo registration is handled by RegistrationPage, with a fixed student role.
// Clients must never choose or assign an administrator role.
export const createUserWithRole = async () => {
  throw new Error("Role assignment is restricted to the project owner.");
};
