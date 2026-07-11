import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { HospitalService } from './hospital.service';

@ApiTags('Hospitals')
@Controller('hospitals')
export class HospitalController {
  constructor(private readonly hospitals: HospitalService) {}

  @Get('nearby')
  nearby(@Query('lat') lat: string, @Query('lng') lng: string, @Query('radius') radius = '10') {
    return this.hospitals.nearby(Number(lat), Number(lng), Number(radius));
  }

  @Get(':id/details')
  details(@Param('id') id: string) {
    return this.hospitals.details(id);
  }

  @Get(':id/services')
  services(@Param('id') id: string) {
    return this.hospitals.services(id);
  }

  @Get(':id/ratings')
  ratings(@Param('id') id: string) {
    return this.hospitals.ratings(id);
  }
}

