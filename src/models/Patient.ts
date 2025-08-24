import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
  OneToMany,
} from "typeorm";
import User from "./User";
import { AgeRange, Gender } from "../utils/definitions";
import { ScheduledSession } from "./ScheduledSession";

enum RelationshipStatus {
  Married = "married",
  Divorced = "divorced",
  Engaged = "engaged",
  Single = "single",
}

enum Personality {
  Religious = "religious",
  Spiritual = "spiritual",
  Both = "both",
  None = "none",
}

enum YesNoNotSure {
  Yes = "yes",
  No = "no",
  NotSure = "not_sure",
}

export enum AnxietyFrequency {
  Daily = "daily",
  SeveralTimesAWeek = "several_times_a_week",
  Occasionally = "occasionally",
  Rarely = "rarely",
  Never = "never",
}

export enum AnxietyAspect {
  Job = "job",
  Finance = "finance",
  Spouse = "spouse",
  Family = "family",
  Friends = "friends",
  SocialMedia = "social_media",
  LifeGoals = "life_goals",
}

export enum SleepQuality {
  Excellent = "excellent",
  Good = "good",
  Fair = "fair",
  Poor = "poor",
  VeryPoor = "very_poor",
}

@Entity()
export class Patient {
  @PrimaryGeneratedColumn()
  id!: number;

  @OneToOne(() => User, { cascade: true })
  @JoinColumn()
  user!: User;

  @Column()
  location!: string;

  @Column({ type: "enum", enum: Gender })
  gender!: Gender;

  @Column({ type: "enum", enum: AgeRange, default: AgeRange.Age18_24 })
  age!: AgeRange;

  @Column({
    type: "enum",
    enum: RelationshipStatus,
    default: RelationshipStatus.Single,
  })
  relationship_status!: RelationshipStatus;

  @Column({
    type: "enum",
    enum: Personality,
    default: Personality.None,
  })
  personality!: Personality;

  @Column({ type: "boolean", default: false })
  has_been_diagnosed_with_mental_health_condition!: boolean;

  @Column({ type: "boolean", default: false })
  has_received_mental_health_treatment!: boolean;

  @Column({ type: "enum", enum: YesNoNotSure, default: YesNoNotSure.No })
  recent_life_changes_or_stressors!: YesNoNotSure;

  @Column({ type: "enum", enum: AnxietyFrequency, nullable: true })
  anxiety_frequency!: AnxietyFrequency;

  @Column({ type: "enum", enum: AnxietyAspect, nullable: true })
  anxiety_aspect!: AnxietyAspect;

  @Column({ type: "enum", enum: SleepQuality, nullable: true })
  sleep_quality!: SleepQuality;

  @Column({ type: "enum", enum: YesNoNotSure, default: YesNoNotSure.No })
  has_lost_interest_in_activities!: YesNoNotSure;

  @Column({ type: "enum", enum: YesNoNotSure, default: YesNoNotSure.No })
  uses_eating_to_cope_with_emotions!: YesNoNotSure;

  @Column({ type: "enum", enum: YesNoNotSure, default: YesNoNotSure.No })
  suicidal_thoughts_last_2_weeks!: YesNoNotSure;

  @OneToMany(() => ScheduledSession, (session) => session.patient)
  sessions!: ScheduledSession[];

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}

export default Patient;
