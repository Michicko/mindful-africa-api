import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity()
export class Community {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "text" })
  about!: string;

  @Column({ type: "array" })
  regulations!: string[];

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}

export default Community;
