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
import { Gender, AgeRange } from "../utils/definitions";
import { ScheduledSession } from "./ScheduledSession";

enum WorkExperience {
  BelowSixMonths = "below_6_months",
  OneYear = "one_year",
  TwoYears = "two_years",
  ThreeYears = "three_years",
  FourYears = "four_years",
  FiveYears = "five_years",
  AboveFiveYears = "above_five_years",
}

enum TherapeuticApproach {
  Psychodynamic = "Psychodynamic",
  Behavioral = "Behavioral",
  Cognitive = "Cognitive",
  Humanistic = "Humanistic",
  Existential = "Existential",
  Gestalt = "Gestalt",
  Dialectical = "Dialectical",
  SolutionFocused = "Solution-Focused",
  Narrative = "Narrative",
  Integrative = "Integrative",
}

enum Qualification {
  BSc = "BSc",
  MSc = "MSc",
  PhD = "PhD",
  Diploma = "Diploma",
  Certificate = "Certificate",
}

enum VolunteerHours {
  OneHour = 1,
  TwoHours = 2,
  ThreeHours = 3,
  FourHours = 4,
  FiveHours = 5,
  SixHours = 6,
}

@Entity()
export class Therapist {
  @PrimaryGeneratedColumn()
  id!: number;

  @OneToOne(() => User, { cascade: true })
  @JoinColumn()
  user!: User;

  @Column({ type: "enum", enum: Gender })
  gender!: Gender;

  @Column()
  location!: string;

  @Column({ type: "enum", enum: AgeRange, default: AgeRange.Age18_24 })
  age!: AgeRange;

  @Column({
    type: "enum",
    enum: WorkExperience,
    default: WorkExperience.BelowSixMonths,
  })
  work_experience!: WorkExperience;

  @Column({ type: "boolean", default: false })
  has_diverse_population_experience!: boolean;

  @Column({ type: "boolean", default: false })
  is_confidential!: boolean;

  @Column({
    type: "enum",
    enum: TherapeuticApproach,
    default: TherapeuticApproach.Behavioral,
  })
  therapeutic_approach!: TherapeuticApproach;

  @Column({ type: "boolean", default: false })
  has_specialization!: boolean;

  @Column()
  institution!: string;

  @Column({ type: "enum", enum: Qualification, default: Qualification.BSc })
  qualification_acquired!: Qualification;

  @Column()
  certification!: string;

  @Column({
    type: "enum",
    enum: VolunteerHours,
    default: VolunteerHours.OneHour,
  })
  volunteer_hours!: VolunteerHours;

  @Column({ type: "text" })
  motivation!: string;

  @OneToMany(() => ScheduledSession, (session) => session.therapist)
  sessions!: ScheduledSession[];

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}

export default Therapist;
