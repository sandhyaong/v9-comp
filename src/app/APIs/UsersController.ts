
import { BaseURL } from '../../config';

export const UsersController = {
  Users: BaseURL + `/api/Users/GetAllUsers`,
  Users_Drp:  BaseURL + `/api/Users/GetAllUsersAsDropdown`,
  UserTransactions: BaseURL + `/api/Users/UserTransactions`,
  UserRoleHistory: BaseURL + `/api/Users/GetUserRoleHistory`,
  CreateUser: BaseURL + `/api/Users/CreateUser`,
  GetUser: BaseURL + `/api/Users/GetUserDetails`,
  UpdateUser: BaseURL + `/api/Users/UpdateUser`,
  ChangeUserActive: BaseURL + `/api/Users/UpdateUserActivation`,
  CreateLocalAdmin: BaseURL + `/api/Users/CreateLocalAdmin`,
}