export interface IUser {
    id: string;
    email: string;
    phone: string;
    firstName: string;
    lastName: string;
    middleName: string | null;
    userType: "seller";
    businessLocation: string;
    businessName: string;
    address: string;
    nin: string | null;
    bvn: string | null;
    userId5: string | null;
    livenessImageUrl: string | null;
    livenessImagePublicId: string | null;
    latitude: number | null;
    longitude: number | null;
    deviceBindingId: null;
    virtualAccountNo: string | null;
    createdAt: string;
    updatedAt: string;
    kyc: {
        id: string;
        livenessDone: boolean;
        completedProfile: boolean;
        ninVerified: boolean;
        bvnVerified: boolean;
        bvnFaceVerified: boolean;
        pinCreated: boolean;
        faceId: string | null;
    };
    businessType: {
        id: string;
        type: string;
        description: string;
    };
}

export interface IBusinessType {
    id: string;
    type: string;
    description: string;
    createdAt: string;
    updatedAt: string;
}
