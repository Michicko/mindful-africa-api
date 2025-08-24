import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
} from "typeorm";
import { ScheduledSession } from "./ScheduledSession";

export enum LiveSessionStatus {
  Active = "active",
  Ended = "ended",
  Expired = "expired",
}

@Entity()
export class LiveSession {
  @PrimaryGeneratedColumn()
  id!: number;

  @OneToOne(() => ScheduledSession, { onDelete: "CASCADE" })
  @JoinColumn()
  scheduled_session!: ScheduledSession;

  @Column({ type: "timestamp", nullable: true })
  started_at!: Date;

  @Column({ type: "timestamp", nullable: true })
  ended_at!: Date;

  @Column({
    type: "enum",
    enum: LiveSessionStatus,
    default: LiveSessionStatus.Active,
  })
  status!: LiveSessionStatus;

  @Column({ type: "text", nullable: true })
  join_url!: string; // Optional, if using something like LiveKit or Jitsi

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}

export default LiveSession;
