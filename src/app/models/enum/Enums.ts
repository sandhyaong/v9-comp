export enum ApplicationRolesEnum
{
    SuperAdmin = 1,
    LocalAdmin = 2,
    Manager = 3,
    StandardUser = 4,
    PublicUser = 5,
}

export enum UserTransactionTypesEnum
{
    NameChanging = 1,
    IsActiveChanging = 2,
    EmailChanging = 3,
    PasswordChanging = 4,
    PhoneChanging = 5,
    AddressChanging = 6,
    AccountLock = 7,
    Login = 8,
    Logout = 9,
    ForgetPassword = 10,
    ResetPassword = 11,
}


export enum TicketTypesEnum
{
    Complain = 1,
    Support = 2,
    RequestNewFeature = 3
}
export enum TicketStatusesEnum
{
    Open = 1,
    Reviewed = 2,
    Closed = 3
}

export enum SizeTypeEnum
{
    BraSize = 1,
    ShirtSize = 2,
    WaistSize = 3,        
    HipSize = 4,
    Other = 5
}

export enum OrderStatusEnum
{
    Pending = 1, // this means partial payment
    Canceled = 2, 
    InComplete = 3, // no payment
    Complete = 4 // full payment
}

export enum MediaTypeEnum
{
    Music = 1,
    Video = 2,
    Image = 3 
}

export enum PaymentTypeEnum
{
    Cash = 1,
    CreditCard = 2,
    DebitCard = 3,
    Cheque = 4,
    Refund = 5,
    Reverse = 6,
}

export enum FeeApplyToEnum
{
    Online = 1,
    AdminPanel = 2,
    Both = 3,
}

export enum LineTypeEnum
{
    FrontLine = 1,
    UltraFrontLine = 2,
    BackLine = 3,
}