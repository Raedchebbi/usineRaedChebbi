import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { UsineRaedChebbi } from './usine-raed-chebbi.entity';

@Injectable()
export class UsineStatusNomPrenomInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next
      .handle()
      .pipe(
        map((data: UsineRaedChebbi) => {
          if (data.statut) {
            return data;
          } else {
            return { nom: data.nom };
          }
        }),
      );
  }
}
