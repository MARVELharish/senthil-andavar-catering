import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface MenuItem {
    name: string;
    description: string;
    imageUrl?: string;
    category: string;
    price: number;
}
export interface GalleryPhoto {
    order: bigint;
    caption: string;
    image: ExternalBlob;
}
export interface Service {
    title: string;
    order: bigint;
    icon: string;
    description: string;
}
export interface BookingInquiry {
    guestCount: bigint;
    name: string;
    email: string;
    message: string;
    eventDate: string;
}
export interface Testimonial {
    authorName: string;
    authorRole: string;
    quote: string;
    rating: bigint;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addMenuItem(item: MenuItem): Promise<bigint>;
    addPhoto(photo: GalleryPhoto): Promise<bigint>;
    addService(service: Service): Promise<bigint>;
    addTestimonial(testimonial: Testimonial): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    claimFirstAdmin(): Promise<void>;
    deleteMenuItem(id: bigint): Promise<void>;
    deletePhoto(id: bigint): Promise<void>;
    deleteService(id: bigint): Promise<void>;
    deleteTestimonial(id: bigint): Promise<void>;
    getAllBookingInquiries(): Promise<Array<BookingInquiry>>;
    getAllMenuItems(): Promise<Array<MenuItem>>;
    getAllPhotos(): Promise<Array<GalleryPhoto>>;
    getAllServices(): Promise<Array<Service>>;
    getAllTestimonials(): Promise<Array<Testimonial>>;
    getBookingInquiry(id: bigint): Promise<BookingInquiry>;
    getCallerUserRole(): Promise<UserRole>;
    getMenuItem(id: bigint): Promise<MenuItem>;
    getPhoto(id: bigint): Promise<GalleryPhoto>;
    getService(id: bigint): Promise<Service>;
    getTestimonial(id: bigint): Promise<Testimonial>;
    adminLogin(email: string, password: string): Promise<boolean>;
    hasAdminBeenClaimed(): Promise<boolean>;
    isCallerAdmin(): Promise<boolean>;
    submitBookingInquiry(inquiry: BookingInquiry): Promise<bigint>;
    updateMenuItem(id: bigint, item: MenuItem): Promise<void>;
    updatePhoto(id: bigint, photo: GalleryPhoto): Promise<void>;
    updateService(id: bigint, service: Service): Promise<void>;
    updateTestimonial(id: bigint, testimonial: Testimonial): Promise<void>;
}
