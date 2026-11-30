import type { ROLE, STATUS } from "@prisma/client";

export const allowedRoleForOrderManagement: ROLE[] = ["ADMIN", "ORDER_MANAGER"];
export const allowedRoleForCarouselManagement: ROLE[] = ["ADMIN"];
export const allowedRoleForCategoryAndProductManagement: ROLE[] = [
    "ADMIN",
    "PRODUCT_MANAGER",
];
export const allowedRoleForAccountManagement: ROLE[] = ["ADMIN", "ACCOUNTANT"];
export const allowedRoleForJobManagement: ROLE[] = ["ADMIN", "JOB_MANAGER"];
export const allowedRoleForDispatchManagement: ROLE[] = ["ADMIN", "DISPATCHER"];
export const allowedRoleForDistributionManagement: ROLE[] = [
    "ADMIN",
    "DISTRIBUTER",
];

// STATUS
export const orderCancellableStatus: STATUS[] = ["PLACED", "FILE_UPLOADED"];
