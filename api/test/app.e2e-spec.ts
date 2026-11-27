import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { createTestApp } from './create-test-app';

const address = {
  street: 'Rua Augusta',
  number: '1200',
  neighborhood: 'Consolacao',
  city: 'Sao Paulo',
  state: 'SP',
  postalCode: '01304-001',
};

describe('API responses (e2e)', () => {
  let app: INestApplication;
  let close: () => Promise<void>;

  beforeAll(async () => {
    const created = await createTestApp();
    app = created.app;
    close = created.close;
  }, 60_000);

  afterAll(async () => {
    if (close) {
      await close();
    }
  });

  it('hides the password and rejects unknown fields', async () => {
    const created = await request(app.getHttpServer())
      .post('/user')
      .send({ name: 'Ana', email: 'ana@example.com', password: 'correct horse' })
      .expect(201);

    expect(created.body).toEqual({ id: expect.any(Number), name: 'Ana', email: 'ana@example.com' });
    expect(created.body).not.toHaveProperty('password');
    expect(created.body).not.toHaveProperty('passwordHash');

    const listed = await request(app.getHttpServer()).get('/user').expect(200);
    expect(listed.body[0]).not.toHaveProperty('password');
    expect(listed.body[0]).not.toHaveProperty('passwordHash');

    const found = await request(app.getHttpServer()).get(`/user/${created.body.id}`).expect(200);
    expect(found.body).toEqual(created.body);

    const invalid = await request(app.getHttpServer())
      .post('/user')
      .send({ name: 'Bob', email: 'bob@example.com', password: 'correct horse', extra: true })
      .expect(400);
    expect(invalid.body.errorCode).toBe('validation_failed');
  });

  it('updates, conflicts and deletes a user', async () => {
    const created = await request(app.getHttpServer())
      .post('/user')
      .send({ name: 'Caio', email: 'caio@example.com', password: 'correct horse' })
      .expect(201);

    const rival = await request(app.getHttpServer())
      .post('/user')
      .send({ name: 'Rival', email: 'rival@example.com', password: 'correct horse' })
      .expect(201);
    await request(app.getHttpServer())
      .patch(`/user/${rival.body.id}`)
      .send({ email: 'caio@example.com' })
      .expect(409);

    await request(app.getHttpServer())
      .post('/user')
      .send({ name: 'Caio 2', email: 'caio@example.com', password: 'correct horse' })
      .expect(409);

    const updated = await request(app.getHttpServer())
      .patch(`/user/${created.body.id}`)
      .send({ name: 'Caio Silva', email: 'caio.silva@example.com', password: 'another horse' })
      .expect(200);
    expect(updated.body).not.toHaveProperty('password');
    expect(updated.body.email).toBe('caio.silva@example.com');

    await request(app.getHttpServer()).patch(`/user/${created.body.id}`).send({}).expect(200);
    await request(app.getHttpServer()).get('/user/99999').expect(200);
    await request(app.getHttpServer()).patch('/user/99999').send({ name: 'Nobody' }).expect(200);
    await request(app.getHttpServer()).delete('/user/99999').expect(404);
    await request(app.getHttpServer()).delete(`/user/${created.body.id}`).expect(200);
  });

  it('maps profile responses and covers profile branches', async () => {
    const user = await request(app.getHttpServer())
      .post('/user')
      .send({ name: 'Dora', email: 'dora@example.com', password: 'correct horse' })
      .expect(201);
    const other = await request(app.getHttpServer())
      .post('/user')
      .send({ name: 'Eva', email: 'eva@example.com', password: 'correct horse' })
      .expect(201);

    await request(app.getHttpServer()).get('/user/99999/profile').expect(404);
    await request(app.getHttpServer()).get(`/user/${user.body.id}/profile`).expect(404);

    const profile = {
      displayName: 'Dora',
      bio: 'bio',
      birthDate: '1990-01-01T00:00:00.000Z',
      gender: 'female',
      phone: '11999990000',
      document: '12345678900',
      avatarUrl: 'https://example.com/a.png',
      jobTitle: 'Nurse',
      company: 'Aurora',
      website: 'https://example.com',
      locale: 'pt-BR',
      timezone: 'America/Sao_Paulo',
    };
    const created = await request(app.getHttpServer())
      .post(`/user/${user.body.id}/profile`)
      .send(profile)
      .expect(201);
    expect(created.body).not.toHaveProperty('password');
    expect(created.body.displayName).toBe('Dora');

    await request(app.getHttpServer()).post(`/user/${user.body.id}/profile`).send(profile).expect(409);

    await request(app.getHttpServer())
      .post(`/user/${other.body.id}/profile`)
      .send({ displayName: 'Eva', document: '99988877766' })
      .expect(201);
    await request(app.getHttpServer())
      .patch(`/user/${user.body.id}/profile`)
      .send({ document: '99988877766' })
      .expect(409);

    const patched = await request(app.getHttpServer())
      .patch(`/user/${user.body.id}/profile`)
      .send({ ...profile, displayName: 'Dora P' })
      .expect(200);
    expect(patched.body.displayName).toBe('Dora P');
    await request(app.getHttpServer()).patch(`/user/${user.body.id}/profile`).send({}).expect(200);
    await request(app.getHttpServer()).patch('/user/99999/profile').send({ displayName: 'X' }).expect(404);
    await request(app.getHttpServer()).delete(`/user/${user.body.id}/profile`).expect(200);
    await request(app.getHttpServer()).delete(`/user/${user.body.id}/profile`).expect(404);
  });

  it('maps address responses and covers address branches', async () => {
    const user = await request(app.getHttpServer())
      .post('/user')
      .send({ name: 'Fabio', email: 'fabio@example.com', password: 'correct horse' })
      .expect(201);

    await request(app.getHttpServer()).get('/user/99999/address').expect(404);

    const plain = await request(app.getHttpServer())
      .post(`/user/${user.body.id}/address`)
      .send(address)
      .expect(201);
    expect(plain.body.label).toBe('home');
    expect(plain.body.country).toBe('Brasil');
    expect(plain.body.isPrimary).toBe(false);

    const first = await request(app.getHttpServer())
      .post(`/user/${user.body.id}/address`)
      .send({ ...address, isPrimary: true, label: 'home' })
      .expect(201);
    expect(first.body).not.toHaveProperty('password');
    expect(first.body.isPrimary).toBe(true);

    const second = await request(app.getHttpServer())
      .post(`/user/${user.body.id}/address`)
      .send({
        ...address,
        number: '50',
        label: 'work',
        recipient: 'Fabio',
        complement: 'ap 2',
        country: 'Brasil',
        reference: 'corner',
        isPrimary: true,
        latitude: -23.55,
        longitude: -46.63,
      })
      .expect(201);
    expect(second.body.isPrimary).toBe(true);

    const listed = await request(app.getHttpServer()).get(`/user/${user.body.id}/address`).expect(200);
    expect(listed.body).toHaveLength(3);
    expect(listed.body.find((item: { id: number }) => item.id === first.body.id).isPrimary).toBe(false);

    const found = await request(app.getHttpServer())
      .get(`/user/${user.body.id}/address/${second.body.id}`)
      .expect(200);
    expect(found.body.street).toBe('Rua Augusta');
    await request(app.getHttpServer()).get(`/user/${user.body.id}/address/99999`).expect(404);

    const patched = await request(app.getHttpServer())
      .patch(`/user/${user.body.id}/address/${second.body.id}`)
      .send({
        label: 'billing',
        recipient: 'Clinic',
        street: 'Rua Nova',
        number: '9',
        complement: 'sala 1',
        neighborhood: 'Centro',
        city: 'Campinas',
        state: 'SP',
        postalCode: '13010-000',
        country: 'Brasil',
        reference: 'near',
        isPrimary: true,
        latitude: -22.9,
        longitude: -47.06,
      })
      .expect(200);
    expect(patched.body.street).toBe('Rua Nova');
    await request(app.getHttpServer())
      .patch(`/user/${user.body.id}/address/${second.body.id}`)
      .send({})
      .expect(200);
    await request(app.getHttpServer()).patch(`/user/${user.body.id}/address/99999`).send({ street: 'X' }).expect(404);

    await request(app.getHttpServer()).delete(`/user/${user.body.id}/address/${second.body.id}`).expect(200);
    await request(app.getHttpServer()).delete(`/user/${user.body.id}/address/${second.body.id}`).expect(404);
  });
});
