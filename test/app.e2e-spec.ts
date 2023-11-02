import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';
import * as pactum from 'pactum';

describe('AppController (e2e)', () => {
  let app: INestApplication;
  let prisma: PrismaService;

  beforeAll(async () => {
    // Create App
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
      }),
    );
    await app.init();

    // Clean database
    prisma = app.get(PrismaService);
    await prisma.cleanDb();

    // Set pactum baseurl
    pactum.request.setBaseUrl('http://localhost:1312');
    await app.listen(1312);
  });

  afterAll(async () => {
    await app.close();
  });

  const user = {
    email: 'testing@example.com',
    password: '123456',
  };

  describe('Auth', () => {
    describe('Signup', () => {
      it('should fail on bad body', () => {
        return pactum
          .spec()
          .post('/auth/signup')
          .withBody({})
          .expectStatus(400);
      });
      it('should be able to sign up', () => {
        return pactum
          .spec()
          .post('/auth/signup')
          .withBody(user)
          .expectStatus(201)
          .expectBodyContains('access_token');
      });
    });
    describe('Login', () => {
      it('should fail on bad body', () => {
        return pactum.spec().post('/auth/login').withBody({}).expectStatus(400);
      });
      it('should be able to sign up', () => {
        return pactum
          .spec()
          .post('/auth/login')
          .withBody(user)
          .expectStatus(201)
          .expectBodyContains('access_token')
          .stores('access_token', 'access_token'); // ! store the access_token for later tests
      });
    });
  });
  describe('User', () => {
    describe('Me', () => {
      it('should fail with no token', () => {
        return pactum.spec().get('/user/me').expectStatus(401);
      });
      it('should be able to get current user', () => {
        return pactum
          .spec()
          .get('/user/me')
          .withHeaders({
            Authorization: 'Bearer $S{access_token}',
          })
          .expectStatus(200)
          .expectBodyContains(user.email);
      });
    });
  });
});
