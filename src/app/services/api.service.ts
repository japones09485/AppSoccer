import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { User } from '../interfaces/interfaces';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private urlAPI = environment.apiURL;
  public user !: User;

  constructor(private http: HttpClient) { }

  getUser(): User {
    if (!this.user) {
      const userData = sessionStorage.getItem('user');
      if (userData) {
        this.user = JSON.parse(userData);
      }
    }
    return this.user;
  }

  logOut() {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');

  }


  getUsuario(): User | null {
    const userStr = sessionStorage.getItem('user');
    if (!userStr) return null;
    try {
      return JSON.parse(userStr) as User;
    } catch {
      return null;
    }
  }


  calcularEdad(fechaNacimiento: string | Date): number {
    const fechaNac = new Date(fechaNacimiento);
    const hoy = new Date();

    let edad = hoy.getFullYear() - fechaNac.getFullYear();
    const mes = hoy.getMonth() - fechaNac.getMonth();

    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNac.getDate())) {
      edad--;
    }

    return edad;
  }



  logInFront(payload: any) {
    return this.http.post(`${this.urlAPI}auth/jwt_login/2`, payload);
  }


  //Torneos
  get_All_torneos(pagina?: number, idUsuario?: number, perfil?: number) {
    return this.http.post(this.urlAPI + `Rest_api/get_All_torneos`, { pagina, idUsuario, perfil });
  }

  get_All_torneosFilt(nombre: string, estado: string, idUsuario?: number, perfil?: number) {
    return this.http.post(this.urlAPI + `Rest_api/get_All_torneosFilt`, { nombre, estado, idUsuario, perfil });
  }


  get_All_torneos_Dele() {
    return this.http.get(this.urlAPI + `Rest_api/get_All_torneos_Dele`);
  }

  //creacion categoria
  addTorneo(payload: any) {
    return this.http.post(this.urlAPI + `Rest_api/add_torneo`, payload);
  }

  deleteTorneo(idTorneo: number, idUsuario?: number, perfil?: number) {
    return this.http.post(this.urlAPI + `Rest_api/deleteTorneo`, { idTorneo, idUsuario, perfil });
  }

  getById_Torneo(idTorneo: number) {
    return this.http.post(this.urlAPI + `Rest_api/getById_Torneo`, { idTorneo });
  }



  //equipos

  get_All_equipos_torneo(IdTorneo: any) {
    //trae los equipos que cumplan la categoria
    return this.http.post(this.urlAPI + `Rest_api/get_All_equipos_torneo`, { IdTorneo });
  }

  get_All_eq() {
    return this.http.get(this.urlAPI + `Rest_api/get_All_eq`);
  }


  get_All_equipos(pagina?: number) {
    return this.http.post(this.urlAPI + `Rest_api/get_All_equipos`, { pagina });
  }

  get_All_EquiposFilt(nombre: string, email: string, pagina?: number) {
    return this.http.post(this.urlAPI + `Rest_api/get_All_EquiposFilt`, { nombre, email, pagina });
  }

  get_All_equipos_torneoFilt(nombre: string, email: string,idT: any) {
    return this.http.post(this.urlAPI + `Rest_api/get_All_equipos_torneoFilt`, { nombre, email,idT });
  }


  add_equipo(payload: any) {
    return this.http.post(this.urlAPI + `Rest_api/add_equipo`, payload);
  }

  deleteEquipo(idEquipo: number) {
    return this.http.post(this.urlAPI + `Rest_api/deleteEquipo`, { idEquipo });
  }


  editEquipo(idEquipo: number) {
    return this.http.post(this.urlAPI + `Rest_api/editEquipo`, { idEquipo });
  }




  Equipo_User(idUsuario: any) {
    return this.http.post(this.urlAPI + `Rest_api/Equipo_User`, { idUsuario });
  }

  //usuarios

  get_All_users(pagina?: number) {

    return this.http.post(this.urlAPI + `Rest_api/get_All_users`, { pagina });
  }

  get_All_usersFilt(nombre: string, usuario: string, perfil: string, pagina?: number) {
    return this.http.post(this.urlAPI + `Rest_api/get_All_usersFilt`, { nombre, usuario, perfil, pagina });
  }

  add_user(payload: any) {
    return this.http.post(this.urlAPI + `Rest_api/add_user`, payload);
  }

  editUser(idUser: number) {
    return this.http.post(this.urlAPI + `Rest_api/editUser`, { idUser });
  }

  deleteUser(idUser: number) {
    return this.http.post(this.urlAPI + `Rest_api/deleteUser`, { idUser });
  }

  toggleEstadoUser(idUser: number, estado: number) {
    return this.http.post(this.urlAPI + `Rest_api/toggleEstadoUser`, { idUser, estado });
  }

  cargarGruposExcel(
    idTorneo: number,
    grupos: { nombre: string; equipos: number[] }[],
    fases: {
      numFase: number;
      prePartidos: {
        grupoDestino: string;
        tipoEq1: string;
        grupoEq1: string;
        posEq1: number;
        tipoEq2: string;
        grupoEq2: string;
        posEq2: number;
        fecha?: string;
        hora?: string;
        cancha?: string;
        slotId1?: number;
        slotId2?: number;
      }[];
    }[],
    programacion: {
      idLocal: number;
      nombreLocal: string;
      idVisitante: number;
      nombreVisitante: string;
      fecha: string;
      hora: string;
      cancha: string;
      juez: string;
      delegado: string;
      grupo: string;
    }[] = []
  ) {
    return this.http.post(this.urlAPI + `Rest_api/cargarGruposExcel`, { idTorneo, grupos, fases, programacion });
  }

  reemplazarEquipo(idTorneo: number, idEquipoViejo: number, idEquipoNuevo: number) {
    return this.http.post(this.urlAPI + `Rest_api/reemplazarEquipo`, { idTorneo, idEquipoViejo, idEquipoNuevo });
  }

  get_user_perfil(perfil: number) {
    return this.http.post(this.urlAPI + `Rest_api/get_user_perfil`, { perfil });
  }

  //jugadores

  get_All_jugadores(pagina?: number) {
    return this.http.post(this.urlAPI + `Rest_api/get_All_jugadores`, { pagina });
  }

  get_All_jugadoresFilt(nombre: string, identificacion: string, correo: string, pagina?: number) {
    return this.http.post(this.urlAPI + `Rest_api/get_All_jugadoresFilt`, { nombre, identificacion, correo, pagina });
  }


  get_All_jugadoresAct() {
    return this.http.get(this.urlAPI + `Rest_api/get_All_jugadoresAct`);
  }

  get_All_jugadoresClub(IdEquipo: any, Idcategoria: number) {
    return this.http.post(this.urlAPI + `Rest_api/AddEquipoGr`, { IdEquipo, Idcategoria });

  }

  add_jugador(payload: any) {
    return this.http.post(this.urlAPI + `Rest_api/add_jugador`, payload,);
  }

  
  editJugador(idJugador: number) {
    return this.http.post(this.urlAPI + `Rest_api/editJugador`, { idJugador });
  }

  valid_jugador(identificacion: number) {
    return this.http.post(this.urlAPI + `Rest_api/valid_jugador`, { identificacion });
  }


  jugadoresClub(idClub: number) {
    return this.http.post(this.urlAPI + `Rest_api/jugadoresClub`, { idClub });
  }

  deleteJugador(idJugador: number) {
    return this.http.post(this.urlAPI + `Rest_api/deleteJugador`, { idJugador });
  }

  getById_Grupos(idTorneo: number) {
    return this.http.post(this.urlAPI + `Rest_api/getById_Grupos`, { idTorneo });
  }

  AddEquipoGr(IdTorneo: number, IdGrupo: number, IdEquipo: number) {

    return this.http.post(this.urlAPI + `Rest_api/AddEquipoGr`, { IdTorneo, IdGrupo, IdEquipo });

  }

  deleteEqGr(idGrupo: number, idEquipo: number, idTorneo: number) {

    return this.http.post(this.urlAPI + `Rest_api/deleteEqGr`, { idGrupo, idEquipo, idTorneo });

  }

  get_Calendary(IdTorneo: number) {
    return this.http.post(this.urlAPI + `Rest_api/get_Calendary`, { IdTorneo });
  }

  calendarioPartidos(IdTorneo: number, tipoCalendary: string) {
    return this.http.post(this.urlAPI + `Rest_api/calendarioPartidos`, { IdTorneo, tipoCalendary });

  }

  UpdateClanedary(IdTorneo: number, idCalendary: number, Fecha: string, Hora: string, Cancha: string, Juez: number) {
    return this.http.post(this.urlAPI + `Rest_api/UpdateClanedary`, { IdTorneo, idCalendary, Fecha, Hora, Cancha, Juez });
  }

  get_All_canchas() {
    return this.http.get(this.urlAPI + `Rest_api/All_canchas`);
  }

  add_cancha(payload: any) {
    return this.http.post(this.urlAPI + `Rest_api/add_cancha`, payload);
  }

  editCancha(id: number) {
    return this.http.post(this.urlAPI + `Rest_api/editCancha`, { id });

  }


  deleteCancha(id: number) {
    return this.http.post(this.urlAPI + `Rest_api/deleteCancha`, { id });
  }

  getEmpGrupos() {
    return this.http.get(this.urlAPI + `Rest_api/getEmpGrupos`);
  }

  saveEmpGrupo(payload: any) {
    return this.http.post(this.urlAPI + `Rest_api/saveEmpGrupo`, payload);
  }

  deleteEmpGrupo(id: number) {
    return this.http.post(this.urlAPI + `Rest_api/deleteEmpGrupo`, { id });
  }

  getEmparejamientos() { return this.http.get(this.urlAPI + `Rest_api/getEmparejamientos`); }
  saveEmparejamiento(payload: any) { return this.http.post(this.urlAPI + `Rest_api/saveEmparejamiento`, payload); }
  deleteEmparejamiento(id: number) { return this.http.post(this.urlAPI + `Rest_api/deleteEmparejamiento`, { id }); }
  generateEmparejamientos() { return this.http.post(this.urlAPI + `Rest_api/generateEmparejamientos`, {}); }


  get_All_categorias() {
    return this.http.get(this.urlAPI + `Rest_api/All_categorias`);
  }

  get_All_categorias_activas() {
    return this.http.get(this.urlAPI + `Rest_api/All_categorias_activas`);
  }


  add_categoria(payload: any) {
    return this.http.post(this.urlAPI + `Rest_api/add_categoria`, payload);
  }

  editCategoria(id: number) {
    return this.http.post(this.urlAPI + `Rest_api/editCategoria`, { id });

  }

  get_Categorias_equipo(IdEquipo: number) {
    return this.http.post(this.urlAPI + `Rest_api/get_Categorias_equipo`, { IdEquipo });

  }

  eliminarJugadorClub(jugador: number, categoria: number, equipo: number) {
    return this.http.post(this.urlAPI + `Rest_api/eliminarJugadorClub`, { jugador, categoria, equipo });
  }

  get_jugadores_categorias(categoria: any) {
    return this.http.post(this.urlAPI + `Rest_api/get_jugadores_categorias`, { categoria });
  }

  agregar_jugador_categoria(IdEquipo: number, Idcategoria: number, Idjugador: number) {
    return this.http.post(this.urlAPI + `Rest_api/agregar_jugador_categoria`, { IdEquipo, Idcategoria, Idjugador });
  }

  agregar_jugador_categoria_Club(IdTorneo: number, IdEquipo: any, Idcategoria: number, Idjugador: number) {
    return this.http.post(this.urlAPI + `Rest_api/agregar_jugador_categoria_Club`, { IdTorneo, IdEquipo, Idcategoria, Idjugador });
  }

  guardarResultadoP(payload: any) {
    return this.http.post(this.urlAPI + `Rest_api/guardarResultadoP`, payload);
  }

  jugadoresEquipo(IdEquipo: any, Idcategoria: number) {
    return this.http.post(this.urlAPI + `Rest_api/jugadoresEquipo`, { IdEquipo, Idcategoria });
  }

  ValidarResultado(idpartido: number, idTorneo: string, fase: number) {
    return this.http.post(this.urlAPI + `Rest_api/ValidarResultado`, { idpartido, idTorneo, fase });
  }

  ReversarResultado(idpartido: number, idTorneo: string) {
    return this.http.post(this.urlAPI + `Rest_api/ReversarResultado`, { idpartido, idTorneo });
  }

  get_All_jueces() {
    return this.http.get(this.urlAPI + `Rest_api/get_All_jueces`);
  }

  saveJuez(payload: any) {
    return this.http.post(this.urlAPI + `Rest_api/saveJuez`, payload);
  }


  editJuez(idJuez: number) {
    return this.http.post(this.urlAPI + `Rest_api/editJuez`, { idJuez });
  }

  deleteJuez(idJuez: number) {
    return this.http.post(this.urlAPI + `Rest_api/deleteJuez`, { idJuez });
  }

  validarFase(IdTorneo: number, numFase: number) {
    return this.http.post(this.urlAPI + `Rest_api/validarFase`, { IdTorneo, numFase });
  }

  guardarPrePartido(payload: any) {
    return this.http.post(this.urlAPI + `Rest_api/guardarPrePartido`, payload);
  }

  getPrePartido(IdTorneo: number) {
    return this.http.post(this.urlAPI + `Rest_api/getPrePartido`, { IdTorneo });
  }

  deletecalenPr(id: number, IdTorneo: number) {
    return this.http.post(this.urlAPI + `Rest_api/deletecalenPr`, { id, IdTorneo });
  }

  CerrarFase(IdTorneo: number, fase: number) {
    return this.http.post(this.urlAPI + `Rest_api/CerrarFase`, { IdTorneo, fase });
  }

  get_NameFases(IdTorneo: number) {
    return this.http.post(this.urlAPI + `Rest_api/get_NameFases`, { IdTorneo });
  }

  guardarNFase(IdTorneo: number, fase: number, nombre: string) {
    return this.http.post(this.urlAPI + `Rest_api/guardarNFase`, { IdTorneo, fase, nombre });
  }

  guardarNGrupo(IdGrupo: number, nombre: string) {
    return this.http.post(this.urlAPI + `Rest_api/guardarNGrupo`, { IdGrupo, nombre });
  }


  guardarProgramacion(IdTorneo: number, idPartido: number, fecha: string, hora: string, juez: number, cancha: number, delegado: number) {
    return this.http.post(this.urlAPI + `Rest_api/guardarProgramacion`, { IdTorneo, idPartido, fecha, hora, juez, cancha, delegado });
  }

  guardarProgramacionPre(IdTorneo: number, idPartido: number, fecha: string, hora: string, juez: number, cancha: number, delegado: number) {
    return this.http.post(this.urlAPI + `Rest_api/guardarProgramacionPre`, { IdTorneo, idPartido, fecha, hora, juez, cancha, delegado });
  }

  GoleadorTorneo(idTorneo: number) {

    return this.http.post(this.urlAPI + `Rest_api/GoleadorTorneo`, { idTorneo });

  }

   VallaMenosVencidaTorneo(idTorneo: number) {

    return this.http.post(this.urlAPI + `Rest_api/VallaMenosVencidaTorneo`, { idTorneo });

  }


  AnularPartido(IdPartido: number, IdTorneo: number, estado: number) {

    return this.http.post(this.urlAPI + `Rest_api/AnularPartido`, { IdPartido, IdTorneo, estado });

  }

  CambiarEstadoT(nuevoEstado: number, IdTorneo: number, idUsuario?: number, perfil?: number) {
    return this.http.post(this.urlAPI + `Rest_api/CambiarEstadoT`, { nuevoEstado, IdTorneo, idUsuario, perfil });
  }

  TorneosEquipo(IdEquipo: number) {
    return this.http.post(this.urlAPI + `Rest_api/TorneosEquipo`, { IdEquipo });
  }

  jugadoresEquipoTorneo(IdTorneo: any, Idequipo: any, Idpartido ?: any) {
    return this.http.post(this.urlAPI + `Rest_api/jugadoresEquipoTorneo`, { Idequipo, IdTorneo,Idpartido });
  }

  jugadoresTorneoPartido(IdTorneo: number, IdPartido: number, IdEquipo: any) {
    return this.http.post(this.urlAPI + `Rest_api/jugadoresTorneoPartido`, { IdEquipo, IdPartido, IdTorneo });
  }



  eliminarJugadorTorneo(jugador: number, torneo: number, equipo: number) {
    return this.http.post(this.urlAPI + `Rest_api/eliminarJugadorTorneo`, { jugador, torneo, equipo });
  }

  MailContra(IdUsuario: number) {
    return this.http.post(this.urlAPI + `Rest_api/MailContra`, { IdUsuario });
  }

  getUsuariosEquipo(IdEquipo: number) {
    return this.http.post(this.urlAPI + `Rest_api/getUsuariosEquipo`, { IdEquipo });
  }

  MailCredencialesEquipo(IdEquipo: number) {
    return this.http.post(this.urlAPI + `Rest_api/MailCredencialesEquipo`, { IdEquipo });
  }

  guardarInscripcionJug(IdTorneo: number, IdPartido: number, IdEquipo: any, data: any) {
    return this.http.post(this.urlAPI + `Rest_api/guardarInscripcionJug`, { IdTorneo, IdPartido, IdEquipo, data });
  }

  jugadoresPartidoRol(IdTorneo: number, IdPartido: number) {
    return this.http.post(this.urlAPI + `Rest_api/jugadoresPartidoRol`, { IdPartido, IdTorneo });
  }

  CarnetsEquipo(IdTorneo: number, IdEquipo: any) {
    return this.http.post(this.urlAPI + `Rest_api/CarnetsEquipo`, { IdTorneo, IdEquipo });
  }

  EquiposTorneo(IdTorneo: number) {
    return this.http.post(this.urlAPI + `Rest_api/EquiposTorneo`, { IdTorneo });
  }


  guardarNPartido(Grupo: any, Equipo1: number, Equipo2: number) {

    return this.http.post(this.urlAPI + `Rest_api/guardarNPartido`, { Grupo, Equipo1, Equipo2 });

  }

  AddAllJugadores(IdTorneo: number, IdEquipo: any) {
    return this.http.post(this.urlAPI + `Rest_api/AddAllJugadores`, { IdTorneo, IdEquipo });
  }

  InscribirJugadoresPartido(partido: any) {
    return this.http.post(this.urlAPI + `Rest_api/InscribirJugadoresPartido`, { partido });
  }

  cambiarEstadoPart(idTorneo: number, equipo: number, estadoActual: boolean, max_jugadores?: number | null) {
    return this.http.post(this.urlAPI + `Rest_api/cambiarEstadoPart`, { idTorneo, equipo, estadoActual, max_jugadores });
  }
  editMaxJugPart(idTorneo: number, equipo: number, max_jugadores: number | null) {
    return this.http.post(this.urlAPI + `Rest_api/editMaxJugPart`, { idTorneo, equipo, max_jugadores });
  }

  get_jugadores_categoriasId(categoria: any, IdTorneo: any) {
    return this.http.post(this.urlAPI + `Rest_api/get_jugadores_categoriasId`, { categoria, IdTorneo });
  }

  get_jugadores_Torneo_Equipo(IdTorneo: string, IdEquipo: string) {
    return this.http.post(this.urlAPI + `Rest_api/get_jugadores_Torneo_Equipo`, { IdTorneo, IdEquipo });
  }

  anularFase(IdTorneo: number, fase: number) {
    return this.http.post(this.urlAPI + `Rest_api/anularFase`, { IdTorneo, fase });
  }

  RecalcularFase(IdTorneo: number, fase: number) {
    return this.http.post(this.urlAPI + `Rest_api/RecalcularFase`, { IdTorneo, fase });
  }

  InfoTarjeta(IdTorneo: number, jugador: number, tipo: string) {
    return this.http.post(this.urlAPI + `Rest_api/InfoTarjeta`, { IdTorneo, jugador, tipo });
  }

  QuitarSancion(IdTorneo: number, jugador: number, tipo: string) {
    return this.http.post(this.urlAPI + `Rest_api/QuitarSancion`, { IdTorneo, jugador, tipo });
  }

  get_direccion_equipo(IdEquipo: any) {
    return this.http.post(this.urlAPI + `Rest_api/get_direccion_equipo`, { IdEquipo });
  }

  saveTecnico(payload: any) {
    return this.http.post(this.urlAPI + `Rest_api/saveTecnico`, payload);
  }

  updateTecnico(payload: any) {
    return this.http.post(this.urlAPI + `Rest_api/updateTecnico`, payload);
  }

  deletedireccion(idDireccion: number,IdEquipo: any) {
    return this.http.post(this.urlAPI + `Rest_api/deletedireccion`, { idDireccion,IdEquipo });
  }
  
  direccionTecnicaP(IdPartido: any) {
    return this.http.post(this.urlAPI + `Rest_api/direccionTecnicaP`, { IdPartido });
  }

  guardarDireccion(idPartidoD: number,idEquipo: number, entrenadorId: any, delegadoId: any, asistenteId: any){
    return this.http.post(this.urlAPI + `Rest_api/guardarDireccion`, { idPartidoD, idEquipo, entrenadorId, delegadoId, asistenteId });
  }

  ReporteJugadores(IdEquipo: number, IdTorneo: number){
   return this.http.post(this.urlAPI + `Rest_api/ReporteJugadores`, { IdEquipo, IdTorneo });
  }

  GetTorneoFechas(FechaInicio: any, FechaFin: any){
       return this.http.post(this.urlAPI + `Rest_api/GetTorneoFechas`, { FechaInicio, FechaFin });
  }

  cambiarEquipoTr( IdTorneo: number,equipoSelect: number,IdEquipoNew: string, ){
    return this.http.post(this.urlAPI + `Rest_api/cambiarEquipoTr`, { IdTorneo,  equipoSelect , IdEquipoNew });
  }


  uploadMasivoT(formData: FormData): Observable<any> {
    return this.http.post(`${this.urlAPI}Rest_api/uploadMasivoT`, formData);
  }

  // Ubicación geográfica
  get_departamentos() {
    return this.http.get(this.urlAPI + `Ciudades_APi/get_departamentos`);
  }

  get_ciudades_by_departamento(fk_departamento: number) {
    return this.http.post(this.urlAPI + `Ciudades_APi/get_ciudades_by_depto`, { fk_departamento });
  }

  add_ciudad(data: { fk_departamento: number; nombre: string }) {
    return this.http.post(this.urlAPI + `Ciudades_APi/add_ciudad`, data);
  }

  delete_ciudad(id: number) {
    return this.http.post(this.urlAPI + `Ciudades_APi/delete_ciudad`, { id });
  }

 // En api.service.ts

getImagenJugador(image: string) {
  return this.http.get(`${this.urlAPI}${image}`, { responseType: 'blob' });
}

  // ── Formularios de inscripción ──────────────────────────────

  get_all_formularios() {
    return this.http.post(this.urlAPI + 'Rest_api/get_all_formularios', {});
  }

  get_formularios_activos() {
    return this.http.post(this.urlAPI + 'Rest_api/get_formularios_activos', {});
  }

  get_formulario_by_id(id: number) {
    return this.http.post(this.urlAPI + 'Rest_api/get_formulario_by_id', { id });
  }

  get_formulario_torneo(idTorneo: number) {
    return this.http.post(this.urlAPI + 'Rest_api/get_formulario_torneo', { idTorneo });
  }

  crear_formulario(payload: any) {
    return this.http.post(this.urlAPI + 'Rest_api/crear_formulario', payload);
  }

  update_formulario(payload: any) {
    return this.http.post(this.urlAPI + 'Rest_api/update_formulario', payload);
  }

  toggle_activo_formulario(id: number, activo: number) {
    return this.http.post(this.urlAPI + 'Rest_api/toggle_activo_formulario', { id, activo });
  }

  guardar_respuesta_formulario(fk_formulario: number, fk_torneo: number, fk_equipo: number, respuestas: string) {
    return this.http.post(this.urlAPI + 'Rest_api/guardar_respuesta_formulario', { fk_formulario, fk_torneo, fk_equipo, respuestas });
  }

  get_respuesta_equipo_torneo(fk_formulario: number, fk_torneo: number, fk_equipo: number) {
    return this.http.post(this.urlAPI + 'Rest_api/get_respuesta_equipo_torneo', { fk_formulario, fk_torneo, fk_equipo });
  }

  get_respuestas_torneo(fk_formulario: number, fk_torneo: number) {
    return this.http.post(this.urlAPI + 'Rest_api/get_respuestas_torneo', { fk_formulario, fk_torneo });
  }

  delete_formulario(id: number) {
    return this.http.post(this.urlAPI + 'Rest_api/delete_formulario', { id });
  }

  clonar_formulario(id: number, titulo: string) {
    return this.http.post(this.urlAPI + 'Rest_api/clonar_formulario', { id, titulo });
  }

  add_campo_formulario(payload: any) {
    return this.http.post(this.urlAPI + 'Rest_api/add_campo_formulario', payload);
  }

  update_campo_formulario(payload: any) {
    return this.http.post(this.urlAPI + 'Rest_api/update_campo_formulario', payload);
  }

  swap_campo_orden(id_a: number, id_b: number, fk_formulario: number) {
    return this.http.post(this.urlAPI + 'Rest_api/swap_campo_orden', { id_a, id_b, fk_formulario });
  }

  guardar_orden_campos(fk_formulario: number, orden: { id: number; orden: number }[]) {
    return this.http.post(this.urlAPI + 'Rest_api/guardar_orden_campos', { fk_formulario, orden: JSON.stringify(orden) });
  }

  delete_campo_formulario(id: number, fk_formulario: number) {
    return this.http.post(this.urlAPI + 'Rest_api/delete_campo_formulario', { id, fk_formulario });
  }

  get_formulario_publico(id: number) {
    return this.http.post(this.urlAPI + 'Rest_api/get_formulario_publico', { id });
  }

  guardar_respuesta_publica(fk_formulario: number, email: string, respuestas: string, archivos: { [campoId: number]: File } = {}) {
    const fd = new FormData();
    fd.append('fk_formulario', String(fk_formulario));
    fd.append('email', email);
    fd.append('respuestas', respuestas);
    for (const [campoId, file] of Object.entries(archivos)) {
      fd.append('archivo_' + campoId, file, file.name);
    }
    return this.http.post(this.urlAPI + 'Rest_api/guardar_respuesta_publica', fd);
  }

  delete_respuesta_formulario(id: number) {
    return this.http.post(this.urlAPI + 'Rest_api/delete_respuesta_formulario', { id });
  }

  upload_imagen_cabecera(id: number, file: File) {
    const fd = new FormData();
    fd.append('id', String(id));
    fd.append('imagen', file, file.name);
    return this.http.post(this.urlAPI + 'Rest_api/upload_imagen_cabecera', fd);
  }

  get_respuestas_formulario(id: number) {
    return this.http.post(this.urlAPI + 'Rest_api/get_respuestas_formulario', { id });
  }

  get_archivo_base64(ruta: string) {
    return this.http.post(this.urlAPI + 'Rest_api/get_archivo_base64', { ruta });
  }

  resetear_respuestas_publicas() {
    return this.http.post(this.urlAPI + 'Rest_api/resetear_respuestas_publicas', {});
  }

}
