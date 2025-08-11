import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { StoresService } from './stores/stores.service';

async function run() {
    const app = await NestFactory.createApplicationContext(AppModule);
    const svc = app.get(StoresService);

    const killa = await svc.createStore({
        name: 'Aretes Killa',
        city: 'Barranquilla',
        description: 'Accesorios hechos a mano',
    });
    await svc.addProduct(killa.id, { name: 'Aretes luna', price: 35000 });

    const sombra = await svc.createStore({
        name: 'Sombreros Sombra',
        city: 'Soledad',
        description: 'Sombreros artesanales',
    });
    await svc.addProduct(sombra.id, { name: 'Sombrero vueltiao', price: 120000 });

    await app.close();
}

run().catch((e) => { console.error(e); process.exit(1); });
