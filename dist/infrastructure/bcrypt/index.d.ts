export declare class BcryptEncryption {
    static encrypt(password: string): Promise<string>;
    static compare(password: string, hash: string): Promise<boolean>;
}
