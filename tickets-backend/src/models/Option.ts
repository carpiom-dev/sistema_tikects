import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from "typeorm";
import { Module } from "./Module";
import { ProfileOption } from "./ProfileOption";

@Entity("options")
export class Option {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar" })
  name!: string;

  @Column({ type: "varchar" })
  path!: string;

  @Column({ type: "varchar" })
  icon!: string;

  @ManyToOne(() => Module, (module) => module.options)
  @JoinColumn({ name: "module_id" })
  module!: Module;

  @Column({ name: "module_id" })
  moduleId!: string;

  @OneToMany(() => ProfileOption, (po) => po.option)
  profileOptions!: ProfileOption[];
}
