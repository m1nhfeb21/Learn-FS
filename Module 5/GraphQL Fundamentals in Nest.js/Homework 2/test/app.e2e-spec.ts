import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  it('creates an order with nested items', async () => {
    const response = await request(app.getHttpServer())
      .post('/graphql')
      .send({ query: `mutation { createOrder(input: { customerName: "Demo", items: [{ productId: 1, quantity: 2 }, { productId: 2, quantity: 3 }] }) { id customerName items { productId quantity } } }` })
      .expect(200);
    expect(response.body.errors).toBeUndefined();
    expect(response.body.data.createOrder).toEqual({ id: 1, customerName: 'Demo', items: [{ productId: 1, quantity: 2 }, { productId: 2, quantity: 3 }] });
  });

  it('rejects an invalid nested quantity', async () => {
    const response = await request(app.getHttpServer())
      .post('/graphql')
      .send({ query: `mutation { createOrder(input: { customerName: "Demo", items: [{ productId: 1, quantity: "wrong" }] }) { id } }` });
    expect(response.body.errors).toBeDefined();
  });

  afterEach(async () => {
    await app.close();
  });
});
