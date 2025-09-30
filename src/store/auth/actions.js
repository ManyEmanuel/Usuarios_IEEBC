import {api} from 'src/boot/axios.js'
import { defineComponent,ref } from 'vue';
import {useQuasar, LocalStorage } from 'quasar'
import {useStore} from 'vuex'
import { useRouter } from "vue-router";
import auth from '.'

const $q = useQuasar();
const store = useStore();


export const GeneraPermisos = async ({commit}) => {
 /* const valores = window.location.search
  const urlParams = new URLSearchParams(valores)
  const token = urlParams.get('key')
  const sistema = urlParams.get('sistema')
  const usr = urlParams.get('usr')
  localStorage.setItem("token", token)
  localStorage.setItem("sistema", sistema)
  localStorage.setItem("usr", usr)*/
  const token = LocalStorage.getItem('token')
  const sistema = LocalStorage.getItem('sistema')
  console.log("este es el id del sistema", sistema)
  console.log("Este es el token",token)
  const ListaPermisos = []
  const Modulos = await api.get('/Modulos/BySistema/'+sistema,{headers:{'Authorization': 'Bearer'+' '+ token}})
  let ListaModulos = Modulos.data.data
  const Acceso = await api.get('/PermisosModulosUsuarios/Bysuario/'+sistema,{headers:{'Authorization': 'Bearer'+' '+ token}})
  let ListadoAcceso = Acceso.data.data
  ListaModulos.forEach((item) => {
    let filtro = ListadoAcceso.find(elemento => elemento.modulo_Id === item.id)
    if(filtro != undefined){
      ListaPermisos.push({
        id: item.id,
        nombre: item.nombre,
        acceso: true,
        registrar: filtro.registrar,
        actualizar: filtro.actualizar,
        eliminar: filtro.eliminar,
        leer: filtro.leer
      })
    }
  })
  console.log("Este es el listado de permisos",ListaPermisos)
    commit('PermisosUsuarios',ListaPermisos)
    const {CatalogosPermisos, CatalogosPrincipal,CatalogosUsuariosIEEN,CatalogosUsuariosCiudadano,CatalogosUsuariosPP, Bitacora} = await ListadoAccesos(ListaPermisos)
    commit('CatalogosPermisos',CatalogosPermisos)
    commit('CatalogosPrincipal', CatalogosPrincipal)
    commit('CatalogosUsuariosIEEN', CatalogosUsuariosIEEN)
    commit('CatalogosUsuariosCiudadano', CatalogosUsuariosCiudadano)
    commit('CatalogosUsuariosPP', CatalogosUsuariosPP)
    commit('Bitacora', Bitacora)

    console.log("Estos son los permisos",CatalogosPermisos,"Estos son los principales",CatalogosPrincipal)
    return{success: true, msj: "Permisos Guardados"}
  }

  export const ListadoApps = async({commit}) => {
    const token = LocalStorage.getItem('token')
    let appsArray = null
    try {
      const resp = await api.get(`/SistemasUsuarios/ByUSuario`,{headers:{'Authorization': 'Bearer'+' '+ token}})
      if (resp.status == 200) {
        const { success, data } = resp.data
        if (success === true) {
          if (data) {
             appsArray = data.map((app) => {
              return {
                id: app.sistema_Id,
                label: app.sistema,
                avatar: app.logo_Url,
                url: app.url,
              }
            })

          }
        } else {
          return { success, data }
        }
        const logOut = {
          id: 0,
          label: "Cerrar sesión",
          avatar:
            "http://sistema.ieenayarit.org:9170/Imagenes/Sistemas/dbb9640f-dd18-4fc3-b530-7041d8594240.png",
          url: "",
        };
        const universoIEEN = {
          id: 0,
          label: "Ir a universo",
          avatar:
            "http://sistema.ieenayarit.org:9170/Imagenes/Sistemas/67cfdabe-0538-4324-b711-93bcb6cb9a60.png",
          url: "",
        };
        appsArray.push(universoIEEN);
          appsArray.push(logOut);
        commit('Apps', appsArray)
      } else {
        return { success: false, data: "Ocurrió un error, inténtelo de nuevo. Si el error persiste, contacte a soporte" }
      }

    } catch (error) {
      console.log(error)
        return { success: false, data: "Ocurrió un error, inténtelo de nuevo. Si el error persiste, contacte a soporte" }
    }
  }

  export const ListadoAccesos = async (Permisos) => {
    const CatalogosPermisos = []
    const CatalogosPrincipal = []
    const CatalogosUsuariosIEEN = []
    const CatalogosUsuariosCiudadano = []
    const CatalogosUsuariosPP = []
    const Bitacora = []
    Permisos.forEach((item) => {
      switch(item.nombre){
        case 'AccesoPerfil':
          CatalogosPermisos.push({
            id: item.id,
            nombre: item.nombre,
            acceso: item.acceso,
            label: "Acceso sistema por Perfil"
          })
          break;
        /*case 'AccesoUsuario':
          CatalogosPermisos.push({
            id: item.id,
            nombre: item.nombre,
            acceso: item.acceso,
            label: "Acceso sistema por Usuario"
          })
          break;*/
        case 'PermisosPerfil':
          CatalogosPermisos.push({
            id: item.id,
            nombre: item.nombre,
            acceso: item.acceso,
            label: "Permisos de modulos de sistemas por Perfil"
          })
          break;
       /* case 'PermisosUsuario':
          CatalogosPermisos.push({
            id: item.id,
            nombre: item.nombre,
            acceso: item.acceso,
            label: "Permisos de modulos de sistemas por Usuario"
          })
          break;
        /*case 'Usuarios':
          CatalogosPrincipal.push({
            id: item.id,
            nombre: item.nombre,
            acceso: item.acceso,
            label: "Registro de usuarios"
          })
          break;*/
        case 'Sistemas':
          CatalogosPrincipal.push({
            id: item.id,
            nombre: item.nombre,
            acceso: item.acceso,
            label: "Registro de sistemas"
          })
          break;
        case 'Perfiles':
          CatalogosPrincipal.push({
            id: item.id,
            nombre: item.nombre,
            acceso: item.acceso,
            label: "Registro de perfiles"
          })
          break;
        case 'Modulos':
          CatalogosPrincipal.push({
            id: item.id,
            nombre: item.nombre,
            acceso: item.acceso,
            label: "Registro de módulos"
          })
          break;
        case 'UsuariosIEEN':
          CatalogosUsuariosIEEN.push({
            id: item.id,
            nombre: item.nombre,
            acceso: item.acceso,
            label: "Registro de usuarios"
          })
          break;
        case 'AccesoUsuarioIEEN':
          CatalogosUsuariosIEEN.push({
            id: item.id,
            nombre: item.nombre,
            acceso: item.acceso,
            label: "Acceso a sistemas"
          })
          break;
        case 'PermisosUsuarioIEEN':
          CatalogosUsuariosIEEN.push({
            id: item.id,
            nombre: item.nombre,
            acceso: item.acceso,
            label: "Permisos a módulos"
          })
          break;
        case 'UsuariosCiudadanos':
          CatalogosUsuariosCiudadano.push({
            id: item.id,
            nombre: item.nombre,
            acceso: item.acceso,
            label: "Registro de usuarios"
          })
          break;
        case 'AccesoUsuarioCiudadano':
          CatalogosUsuariosCiudadano.push({
            id: item.id,
            nombre: item.nombre,
            acceso: item.acceso,
            label: "Acceso a sistemas"
          })
          break;
        case 'PermisosUsuarioCiudadano':
          CatalogosUsuariosCiudadano.push({
            id: item.id,
            nombre: item.nombre,
            acceso: item.acceso,
            label: "Permisos a módulos"
          })
          break;
        case 'UsuariosPP':
          CatalogosUsuariosPP.push({
            id: item.id,
            nombre: item.nombre,
            acceso: item.acceso,
            label: "Registro de usuarios"
          })
          break;
        case 'AccesoUsuarioPP':
          CatalogosUsuariosPP.push({
            id: item.id,
            nombre: item.nombre,
            acceso: item.acceso,
            label: "Acceso a sistemas"
          })
          break;
        case 'PermisoUsuarioPP':
          CatalogosUsuariosPP.push({
            id: item.id,
            nombre: item.nombre,
            acceso: item.acceso,
            label: "Permisos a módulos"
          })
          break;
        case 'BitacoraAcceso':
          Bitacora.push({
            id: item.id,
            nombre: item.nombre,
            acceso: item.acceso,
            label: "Bitacora de acceso"
          })

      }


    })
    return {CatalogosPermisos,CatalogosPrincipal,CatalogosUsuariosIEEN,CatalogosUsuariosCiudadano,CatalogosUsuariosPP,Bitacora}
  }
 // console.log(ListaPermisos.value);

  //let Mutacion = GuardarPermisos(ListaPermisos.value)
  //console.log(Mutacion)




export const checkToken = async ({commit}) => {
  const token = localStorage.getItem('token')
  if(!token){
    commit('removeToken')
    return {success: false}
  }
  try{
    const resp = await api.post('/Accesos/ValidarToken?token='+token)
    console.log(resp)
    return {success: true}

  }catch(error){
    console.log(error)
    commit('removeToken')
    return { success: false }
  }



}

export const signOut = ({commit}) => {
  commit('removeToken')
  return{success: true, data:'Sesión cerrada'}


}

export const getMe = async({commit,dispatch}, token) => {

}

export default GeneraPermisos
