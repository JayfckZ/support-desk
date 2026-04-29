import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  users = [
    { id: 1, name: 'Joao' },
    { id: 2, name: 'Maria' },
  ];

  findAll() {
    return this.users;
  }

  create(name: string) {
    const newUser = {
      id: this.users.length + 1,
      name,
    };

    this.users.push(newUser);
    return newUser;
  }
}
