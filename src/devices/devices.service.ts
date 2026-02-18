import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Device } from './entities/device.entity';
import { CreateDeviceDto } from './dto/create-device.dto';

@Injectable()
export class DevicesService {
    constructor(
        @InjectRepository(Device)
        private deviceRepository: Repository<Device>,
    ) { }

    create(createDeviceDto: CreateDeviceDto) {
        const device = this.deviceRepository.create(createDeviceDto);
        return this.deviceRepository.save(device);
    }

    findAll() {
        return this.deviceRepository.find();
    }
}
