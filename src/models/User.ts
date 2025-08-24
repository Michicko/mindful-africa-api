import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
} from "typeorm";
import Therapist from "./Therapist";
import Patient from "./Patient";

enum UserRole {
  PATIENT = "patient",
  THERAPIST = "therapist",
  ADMIN = "admin",
}

enum Status {
  UNVERIFIED = "unverified",
  VERIFIED = "verified",
}

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;

  @Column({ type: "timestamp", nullable: true })
  email_verified_at!: Date | null;

  @Column({ type: "enum", enum: Status, default: Status.UNVERIFIED })
  status!: Status;

  @Column({ type: "enum", enum: UserRole, default: UserRole.PATIENT })
  role!: UserRole;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;

  @OneToOne(() => Therapist, (therapist) => therapist.user)
  therapist?: Therapist;

  @OneToOne(() => Patient, (patient) => patient.user)
  patient?: Patient;
}

export default User;
