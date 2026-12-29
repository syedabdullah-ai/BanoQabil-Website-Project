import RolesContext from "./rolesContext";
const RolesState = ({ children }) => (
  <RolesContext.Provider value={{ roles: [{ id: "students", name: "students" }] }}>
    {children}
  </RolesContext.Provider>
);
export default RolesState;
