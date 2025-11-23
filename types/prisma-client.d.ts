declare module "@prisma/client" {
  // Minimal fallback typing to silence TypeScript until the real client is installed/generated.
  // Remove this file after running `npm install @prisma/client` and `npx prisma generate`.
  export class PrismaClient {
    constructor(args?: any);
    $connect(): Promise<void>;
    $disconnect(): Promise<void>;
    $executeRaw(...args: any[]): Promise<any>;
    $queryRaw(...args: any[]): Promise<any>;
    // basic any-indexer for model access: prisma.user.findMany etc.
    [key: string]: any;
  }
  export type Prisma = any;
  export default PrismaClient;
}
