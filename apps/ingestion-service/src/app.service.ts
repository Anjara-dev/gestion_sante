import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Injectable()
export class AppService {
  constructor(private readonly prisma: PrismaService) {}

  getHealth() {
    return { status: 'ok', service: 'ingestion-service' };
  }

  async ingestResource(resource: any) {
    await this.prisma.resource.create({
      data: {
        type: resource?.resourceType ?? 'Unknown',
        payload: resource,
        createdAt: new Date(),
      },
    });
    return { success: true, resourceType: resource?.resourceType ?? 'Unknown' };
  }
}
