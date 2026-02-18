import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('devices')
export class Device {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ unique: true })
    serialNumber: string;

    @Column()
    location: string;

    @CreateDateColumn()
    createdAt: Date;
}
