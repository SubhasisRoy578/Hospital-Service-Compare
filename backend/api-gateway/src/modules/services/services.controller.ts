import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CatalogService } from './catalog.service';
import { ClerkAuthGuard } from '../../shared/clerk-auth.guard';

@ApiTags('Services')
@Controller('services')
@UseGuards(ClerkAuthGuard)
export class ServicesController {
  constructor(private readonly catalog: CatalogService) {}

  @Get('search')
  search(@Query('type') type: string, @Query('location') location = '', @Query('lat') lat?: string, @Query('lng') lng?: string) {
    return this.catalog.search(type, location, lat ? Number(lat) : undefined, lng ? Number(lng) : undefined);
  }

  @Get(':id/availability')
  availability(@Param('id') id: string) {
    return this.catalog.availability(id);
  }

  @Get(':id/price-history')
  priceHistory(@Param('id') id: string) {
    return this.catalog.priceHistory(id);
  }

  @Post('compare')
  compare(@Body('serviceIds') serviceIds: string[]) {
    return this.catalog.compare(serviceIds ?? []);
  }
}
