export interface IRequestPayload {
    deleteUser: {
        id: string;
    };
    businessType: {
        type: string;
        description: string;
    };
}
