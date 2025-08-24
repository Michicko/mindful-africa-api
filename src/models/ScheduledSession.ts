import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import Patient from "./Patient";
import Therapist from "./Therapist";

enum SessionStatus {
  Pending = "pending",
  Confirmed = "confirmed",
  Cancelled = "cancelled",
  Completed = "completed",
}

@Entity()
export class ScheduledSession {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Patient)
  @JoinColumn()
  patient!: Patient;

  @ManyToOne(() => Therapist)
  @JoinColumn()
  therapist!: Therapist;

  @Column({ type: "timestamptz" })
  scheduled_at!: Date;

  @Column({ type: "int", default: 60 }) // Duration in minutes
  duration_minutes!: number;

  @Column({
    type: "enum",
    enum: SessionStatus,
    default: SessionStatus.Pending,
  })
  status!: SessionStatus;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}

export default ScheduledSession;
