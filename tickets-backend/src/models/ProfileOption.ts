import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  Column,
} from "typeorm";
import { Profile } from "./Profile";
import { Option } from "./Option";

@Entity("profile_options")
export class ProfileOption {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => Profile, (profile) => profile.profileOptions)
  @JoinColumn({ name: "profile_id" })
  profile!: Profile;

  @Column({ name: "profile_id" })
  profileId!: string;

  @ManyToOne(() => Option, (option) => option.profileOptions)
  @JoinColumn({ name: "option_id" })
  option!: Option;

  @Column({ name: "option_id" })
  optionId!: string;
}
