import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from "typeorm";

@Entity()
export class AnonymousShare {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "text" })
  text!: string;

  @Column({ type: "boolean", default: false })
  approved!: boolean;

  @CreateDateColumn()
  created_at!: Date;
}

export default AnonymousShare;
