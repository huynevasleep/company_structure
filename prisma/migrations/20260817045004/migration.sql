-- CreateEnum
CREATE TYPE "SingletonKey" AS ENUM ('PRIMARY');

-- CreateEnum
CREATE TYPE "StaticPageStatus" AS ENUM ('DRAFT', 'PUBLISHED');

-- CreateTable
CREATE TABLE "AdminCredential" (
    "key" "SingletonKey" NOT NULL DEFAULT 'PRIMARY',
    "username" VARCHAR(100) NOT NULL,
    "passwordHash" VARCHAR(255) NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "lastLoginAt" TIMESTAMPTZ(3),
    "passwordChangedAt" TIMESTAMPTZ(3),
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "AdminCredential_pkey" PRIMARY KEY ("key")
);

-- CreateTable
CREATE TABLE "AdminSession" (
    "id" TEXT NOT NULL,
    "tokenHash" VARCHAR(64) NOT NULL,
    "adminKey" "SingletonKey" NOT NULL DEFAULT 'PRIMARY',
    "expiresAt" TIMESTAMPTZ(3) NOT NULL,
    "revokedAt" TIMESTAMPTZ(3),
    "lastUsedAt" TIMESTAMPTZ(3),
    "ipHash" VARCHAR(64),
    "userAgent" VARCHAR(500),
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "AdminSession_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LoginAttempt" (
    "id" BIGSERIAL NOT NULL,
    "adminKey" "SingletonKey" NOT NULL DEFAULT 'PRIMARY',
    "ipHash" VARCHAR(64),
    "identifierHash" VARCHAR(64),
    "userAgent" VARCHAR(500),
    "successful" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "LoginAttempt_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SiteSetting" (
    "key" "SingletonKey" NOT NULL DEFAULT 'PRIMARY',
    "siteName" VARCHAR(200) NOT NULL,
    "siteUrl" VARCHAR(2048) NOT NULL,
    "locale" VARCHAR(20) NOT NULL DEFAULT 'pl-PL',
    "timezone" VARCHAR(100) NOT NULL DEFAULT 'Europe/Warsaw',
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "SiteSetting_pkey" PRIMARY KEY ("key")
);

-- CreateTable
CREATE TABLE "SiteSeo" (
    "id" TEXT NOT NULL,
    "siteKey" "SingletonKey" NOT NULL DEFAULT 'PRIMARY',
    "title" VARCHAR(255),
    "titleTemplate" VARCHAR(255),
    "description" VARCHAR(500),
    "canonicalUrl" VARCHAR(2048),
    "openGraphTitle" VARCHAR(255),
    "openGraphDescription" VARCHAR(500),
    "openGraphImageUrl" VARCHAR(2048),
    "robotsIndex" BOOLEAN NOT NULL DEFAULT true,
    "robotsFollow" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "SiteSeo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StaticPage" (
    "id" TEXT NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "slug" VARCHAR(200) NOT NULL,
    "content" TEXT NOT NULL,
    "status" "StaticPageStatus" NOT NULL DEFAULT 'DRAFT',
    "publishedAt" TIMESTAMPTZ(3),
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "StaticPage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StaticPageSeo" (
    "id" TEXT NOT NULL,
    "pageId" TEXT NOT NULL,
    "title" VARCHAR(255),
    "description" VARCHAR(500),
    "canonicalUrl" VARCHAR(2048),
    "openGraphTitle" VARCHAR(255),
    "openGraphDescription" VARCHAR(500),
    "openGraphImageUrl" VARCHAR(2048),
    "robotsIndex" BOOLEAN NOT NULL DEFAULT true,
    "robotsFollow" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "StaticPageSeo_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "AdminCredential_username_key" ON "AdminCredential"("username");

-- CreateIndex
CREATE UNIQUE INDEX "AdminSession_tokenHash_key" ON "AdminSession"("tokenHash");

-- CreateIndex
CREATE INDEX "AdminSession_adminKey_expiresAt_idx" ON "AdminSession"("adminKey", "expiresAt");

-- CreateIndex
CREATE INDEX "AdminSession_expiresAt_idx" ON "AdminSession"("expiresAt");

-- CreateIndex
CREATE INDEX "AdminSession_revokedAt_idx" ON "AdminSession"("revokedAt");

-- CreateIndex
CREATE INDEX "LoginAttempt_adminKey_createdAt_idx" ON "LoginAttempt"("adminKey", "createdAt");

-- CreateIndex
CREATE INDEX "LoginAttempt_ipHash_createdAt_idx" ON "LoginAttempt"("ipHash", "createdAt");

-- CreateIndex
CREATE INDEX "LoginAttempt_successful_createdAt_idx" ON "LoginAttempt"("successful", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "SiteSeo_siteKey_key" ON "SiteSeo"("siteKey");

-- CreateIndex
CREATE UNIQUE INDEX "StaticPage_slug_key" ON "StaticPage"("slug");

-- CreateIndex
CREATE INDEX "StaticPage_status_idx" ON "StaticPage"("status");

-- CreateIndex
CREATE INDEX "StaticPage_status_publishedAt_idx" ON "StaticPage"("status", "publishedAt");

-- CreateIndex
CREATE INDEX "StaticPage_createdAt_idx" ON "StaticPage"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "StaticPageSeo_pageId_key" ON "StaticPageSeo"("pageId");

-- AddForeignKey
ALTER TABLE "AdminSession" ADD CONSTRAINT "AdminSession_adminKey_fkey" FOREIGN KEY ("adminKey") REFERENCES "AdminCredential"("key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LoginAttempt" ADD CONSTRAINT "LoginAttempt_adminKey_fkey" FOREIGN KEY ("adminKey") REFERENCES "AdminCredential"("key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SiteSeo" ADD CONSTRAINT "SiteSeo_siteKey_fkey" FOREIGN KEY ("siteKey") REFERENCES "SiteSetting"("key") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StaticPageSeo" ADD CONSTRAINT "StaticPageSeo_pageId_fkey" FOREIGN KEY ("pageId") REFERENCES "StaticPage"("id") ON DELETE CASCADE ON UPDATE CASCADE;
