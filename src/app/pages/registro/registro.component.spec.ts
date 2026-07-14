import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RegistroComponent } from './registro.component';
import { AuthService } from '../../services/auth.service';
import { ValidacionesService } from '../../services/validaciones.service';

class AuthServiceMock {
  registrar(datos: unknown) {
    return { ok: true, mensaje: 'Registro simulado correctamente.' };
  }
}

describe('RegistroComponent - Semana 6 Reactive Forms y calidad FrontEnd', () => {
  let component: RegistroComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroComponent],
      providers: [
        ValidacionesService,
        provideRouter([]),
        { provide: AuthService, useClass: AuthServiceMock }
      ]
    }).compileComponents();

    const fixture = TestBed.createComponent(RegistroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('debe crear el componente', () => {
    expect(component).toBeTruthy();
  });

  it('debe iniciar con formulario inválido por campos obligatorios vacíos', () => {
    expect(component.registroForm.valid).toBeFalse();
  });

  it('debe invalidar el correo cuando no tiene formato válido', () => {
    const correo = component.registroForm.controls['correo'];

    correo.setValue('correo-malo');

    expect(correo.valid).toBeFalse();
    expect(correo.hasError('email')).toBeTrue();
  });

  it('debe invalidar la contraseña si no contiene número', () => {
    const clave = component.registroForm.controls['clave'];

    clave.setValue('ClaveSinNumero');

    expect(clave.valid).toBeFalse();
    expect(clave.hasError('claveSegura')).toBeTrue();
  });

  it('debe invalidar la contraseña si no contiene mayúscula', () => {
    const clave = component.registroForm.controls['clave'];

    clave.setValue('clave123');

    expect(clave.valid).toBeFalse();
    expect(clave.hasError('claveSegura')).toBeTrue();
  });

  it('debe invalidar el formulario cuando las contraseñas no coinciden', () => {
    component.registroForm.controls['clave'].setValue('Clave123');
    component.registroForm.controls['repetirClave'].setValue('Clave456');
    component.registroForm.updateValueAndValidity();

    expect(component.registroForm.hasError('clavesNoCoinciden')).toBeTrue();
  });

  it('debe invalidar la fecha si la persona tiene menos de 13 años', () => {
    const fechaNacimiento = component.registroForm.controls['fechaNacimiento'];
    const hoy = new Date();
    const menor = new Date(hoy.getFullYear() - 10, hoy.getMonth(), hoy.getDate());

    fechaNacimiento.setValue(menor.toISOString().split('T')[0]);

    expect(fechaNacimiento.valid).toBeFalse();
    expect(fechaNacimiento.hasError('edadMinima')).toBeTrue();
  });



  it('debe aceptar a una persona exactamente de 13 años', () => {
    const fechaNacimiento = component.registroForm.controls['fechaNacimiento'];
    const hoy = new Date();
    const anio = hoy.getFullYear() - 13;
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const dia = String(hoy.getDate()).padStart(2, '0');

    fechaNacimiento.setValue(`${anio}-${mes}-${dia}`);

    expect(fechaNacimiento.valid).toBeTrue();
  });

  it('debe ser válido con datos correctos y dirección vacía opcional', () => {
    component.registroForm.patchValue({
      nombreCompleto: 'Camila Rojas',
      nombreUsuario: 'camila',
      correo: 'camila@correo.cl',
      fechaNacimiento: '2000-05-10',
      direccion: '',
      clave: 'Clave123',
      repetirClave: 'Clave123'
    });

    expect(component.registroForm.valid).toBeTrue();
  });

  it('debe limpiar el formulario con el método limpiar()', () => {
    component.registroForm.patchValue({
      nombreCompleto: 'Camila Rojas',
      nombreUsuario: 'camila',
      correo: 'camila@correo.cl',
      fechaNacimiento: '2000-05-10',
      direccion: 'Av. Siempre Viva 123',
      clave: 'Clave123',
      repetirClave: 'Clave123'
    });

    component.limpiar();

    expect(component.registroForm.controls['nombreCompleto'].value).toBe('');
    expect(component.registroForm.controls['correo'].value).toBe('');
    expect(component.registroForm.controls['direccion'].value).toBe('');
  });

  it('debe marcar todos los campos como tocados si se intenta enviar un formulario inválido', () => {
    component.registrar();

    expect(component.registroForm.invalid).toBeTrue();
    expect(component.registroForm.controls['correo'].touched).toBeTrue();
    expect(component.tipoMensaje).toBe('danger');
  });
});
