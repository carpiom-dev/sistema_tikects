import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from "typeorm";
import { Profile } from "./Profile";
import { Ticket } from "./Ticket";
import { Comment } from "./Comment";
import { Assignment } from "./Assignment";

@Entity("users")
export class User {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar" })
  name!: string;

  @Column({ type: "varchar", unique: true })
  email!: string;

  @Column({ type: "varchar" })
  password!: string;

  @ManyToOne(() => Profile, (profile) => profile.users)
  @JoinColumn({ name: "profile_id" })
  profile!: Profile;

  @Column({ name: "profile_id" })
  profileId!: string;

  @OneToMany(() => Ticket, (ticket) => ticket.user)
  tickets!: Ticket[];

  @OneToMany(() => Ticket, (ticket) => ticket.assignedTo)
  assignedTickets!: Ticket[];

  @OneToMany(() => Comment, (comment) => comment.user)
  comments!: Comment[];

  @OneToMany(() => Assignment, (assignment) => assignment.user)
  assignments!: Assignment[];
}
