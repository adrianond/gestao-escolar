import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { map } from 'rxjs/operators';

/* O API Gateway + Lambda retorna o payload com o body duplamente serializado:
 { "body": "{\"id\":\"123\"}" }.
  Este interceptor desembrulha o JSON interno
  de forma transparente para que serviços e componentes recebam o objeto diretamente.
 */
export const bodyParserInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    map(event => {
      const body = event instanceof HttpResponse ? (event.body as Record<string, unknown>) : null;
      if (event instanceof HttpResponse && body && typeof body['body'] === 'string') {
        try {
          return event.clone({ body: JSON.parse(body['body'] as string) });
        } catch {
          return event;
        }
      }
      return event;
    })
  );
};
