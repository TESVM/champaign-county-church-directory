-- Community events and programs that staff post for any local host.
-- Additive: existing rows keep their church; new columns are optional.

-- AlterTable
ALTER TABLE "Event" ADD COLUMN     "cityId" TEXT,
ADD COLUMN     "hostName" TEXT,
ADD COLUMN     "hostUrl" TEXT,
ADD COLUMN     "staffPosted" BOOLEAN NOT NULL DEFAULT false,
ALTER COLUMN "churchId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "CommunityResource" ADD COLUMN     "address" TEXT,
ADD COLUMN     "cityId" TEXT,
ADD COLUMN     "hostName" TEXT,
ALTER COLUMN "churchId" DROP NOT NULL;

-- CreateIndex
CREATE INDEX "Event_cityId_idx" ON "Event"("cityId");

-- CreateIndex
CREATE INDEX "CommunityResource_cityId_idx" ON "CommunityResource"("cityId");

-- AddForeignKey
ALTER TABLE "Event" ADD CONSTRAINT "Event_cityId_fkey" FOREIGN KEY ("cityId") REFERENCES "City"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CommunityResource" ADD CONSTRAINT "CommunityResource_cityId_fkey" FOREIGN KEY ("cityId") REFERENCES "City"("id") ON DELETE SET NULL ON UPDATE CASCADE;

