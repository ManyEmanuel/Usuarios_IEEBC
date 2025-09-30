<template>
          <!-- Aqui inicia el template con la tabla -->
  <div class="row q-pa-sm q-gutter-md">
      <div class="col-lg-12 col-md-12 col-sm-12">
        <q-btn v-show="PRegistrar" class="q-ma-sm" color="purple-ieen" icon-right="add_circle_outline" label="Agregar nuevo" @click="RegistrarUsuario"/>
          <q-table
              class="col-lg-12 col-md-12 col-sm-12"
              v-show="PLeer"
              title="Registro de usuarios"
              :rows="rowsusuario"
              :columns="columnsusuario"
              :filter="textbuscar"
              row-key ="id"
              color="purple-ieen"
              :loading="loading"
              visible-columns="empleado,id,usuario,email,foto"
              v-model:pagination="pagination"
              no-data-label="No se encontraron registros"
              rows-per-page-label="Registros por página"
              >
              <template v-slot:top-right>
                <q-input v-model="textbuscar" dense label="Buscar"  class="q-pr-md">
                  <template v-slot:append>
                    <q-icon v-if="textbuscar !== ''" name="close" @click="textbuscar = ''" class="cursor-pointer" />
                    <q-icon v-else name="search" />
                  </template>
                </q-input>
                <!--<q-btn v-show="PLeer" flat round color="purple-ieen" icon="archive" @click="exportTable"/>-->
              </template >
              <template v-slot:body ="props">
                <q-tr :props="props">
                  <q-td
                    v-for="col in props.cols"
                    :key="col.name"
                    :props="props"
                  >
                  <div v-if="col.name === 'id' && (props.row.estatus == 'Activo'|| props.row.estatus == null)">
                    <q-btn v-show="PActualizar" flat round color="purple-ieen" icon="edit" @click="EditarUsuarioMetodo(col.value)">
                      <q-tooltip>
                        editar registro
                      </q-tooltip>
                    </q-btn>
                    <q-btn v-show="PActualizar" flat round color="purple-ieen" icon="forward_to_inbox" @click="ReenviarUser(col.value)">
                      <q-tooltip>
                        Reenviar correo de usuario y contraseña
                      </q-tooltip>
                    </q-btn>
                    <q-btn v-show="PActualizar" flat round color="purple-ieen" icon="badge" @click="ReenviarComprobante(col.value)">
                      <q-tooltip>
                        Generar vale de resguardo
                      </q-tooltip>
                    </q-btn>
                    <q-btn v-show="PActualizar" flat round color="purple-ieen" icon="person_off" @click="DeshabilitarUsuario(col.value)">
                      <q-tooltip>
                        Deshabilitar usuario
                      </q-tooltip>
                    </q-btn>
                  </div>
                  <div v-else-if="col.name ==='id' && props.row.estatus == 'Inactivo'" >
                    <q-btn v-show="PActualizar" flat round color="purple-ieen" icon="person" @click="HabilitarUsuario(col.value)">
                      <q-tooltip>
                        Habilitar usuario
                      </q-tooltip>
                    </q-btn>
                  </div>
                  <q-img v-else-if="col.name==='foto'"
                    :src="col.value"
                    spinner-color="white"
                    style="height: 70px; max-width: 60px"
                  />
                  <label v-else>{{col.value}}</label>
                  </q-td>
                </q-tr>
              </template>
          </q-table>
      </div>
  </div>
       <!-- Dialog para el registro de  tipo de area -->
    <q-dialog v-model="RegistroUsuario" persistent transition-show="scale" transition-hide="scale">
      <q-card class="col-12" style="width: 800px; max-width: 80vw;">
        <q-card-section>
          <div class="text-h6">Registro de usuario</div>
        </q-card-section>
        <q-card-section>
          <q-form
            @submit="onSubmit"
            >

            <div class="row items-start">
              <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
                  <q-select
                    class="q-pa-xs"
                    filled
                    use-input
                    v-model="NombreEmpleado"
                    :options="itemsEmpleado"
                    @filter ="filterFn"
                    label="Listado de empleados"
                    lazy-rules
                    :rules="[val => !!val || 'Por favor seleccione un empleado']"
                  />
                </div>
              </div>
              <div class="row items-start">
                <div class="col-lg-6 col-md-6 col-sm-6 col-xs-12">
                  <q-input
                    class="q-pa-xs"
                    filled
                    v-model="nombreUsuario"
                    label="Usuario"
                    lazy-rules
                    :rules="[ val => val && val.length > 0 || 'Por favor ingresa un nombre']"
                  />
                </div>
                <div class="col-lg-6 col-md-6 col-sm-6 col-xs-12">
                  <q-input
                  class="q-pa-xs"
                    filled
                    v-model="emailUsuario"
                    label="Email"
                    lazy-rules
                    type="email"
                    :rules="[ val => val && val.length > 0 || 'Por favor ingresa un Email']"
                  />
                </div>
              </div>
              <div class="row items-start">
                <div class="col-lg-6 col-md-6 col-sm-6 col-xs-12">
                  <q-input
                  class="q-pa-xs"
                    filled
                    v-model="telUsuario"
                    label="Telefono"
                    lazy-rules
                    type="tel"
                    :rules="[ val => val && val.length > 0 || 'Por favor ingresa un telefono']"
                  />
                </div>
                <div class="col-lg-6 col-md-6 col-sm-6 col-xs-12">
                  <q-file
                  class="q-pa-xs"
                    filled
                      v-model="fotoUsuario"
                      label="Seleccione foto de usuario"
                      accept=".jpg, image/*"
                      @rejected="onRejected"
                    >
                    <template v-slot:append>
                      <q-icon name="add_photo_alternate" />
                    </template>
                  </q-file>
                </div>
              </div>
              <q-card-actions align="right">
                <q-btn label="Cancelar" type="reset" color="negative"   @click="RegistroUsuario = false, limpiarRegistro() " />
                <q-btn label="Guardar" type="submit" color="positive" class="q-ml-sm" />
              </q-card-actions>
          </q-form>
        </q-card-section>
      </q-card>
    </q-dialog>

       <!-- Dilog pata la edición del tipo de area -->
    <q-dialog v-model="EditarUsuario" persistent transition-show="scale" transition-hide="scale">
        <q-card style="width: 800px; max-width: 80vw;">

          <q-card-section>
            <div class="text-h6">Editar información de usuario</div>
          </q-card-section>
          <div class="q-pa-xs">
            <h5 class="text-center">{{Etiqueta}}</h5>
         </div>
          <q-card-section>
            <q-form
                @submit="onEdit"
            >
              <q-input  v-show="false" v-model="idusuario" />
              <q-input  v-show="false" v-model="fotoUrl" />
              <div class="row items-start">
                <div class="col-lg-6 col-md-6 col-sm-6 col-xs-12">
                  <q-input
                  class="q-pa-xs"
                    filled
                    v-model="nombreUsuario"
                    label="Usuario"
                    lazy-rules
                    :rules="[ val => val && val.length > 0 || 'Por favor ingresa un nombre']"
                  />
                </div>
                <div class="col-lg-6 col-md-6 col-sm-6 col-xs-12">
                  <q-input
                  class="q-pa-xs"
                    filled
                    v-model="emailUsuario"
                    label="Email"
                    lazy-rules
                    type="email"
                    :rules="[ val => val && val.length > 0 || 'Por favor ingresa un Email']"
                  />
                </div>
              </div>
              <div class="row items-start">
                <div class="col-lg-6 col-md-6 col-sm-6 col-xs-12">
                  <q-input
                  class="q-pa-xs"
                    filled
                    v-model="telUsuario"
                    label="Telefono"
                    lazy-rules
                    type="tel"
                    :rules="[ val => val && val.length > 0 || 'Por favor ingresa un telefono']"
                  />
                </div>
                <div class="col-lg-6 col-md-6 col-sm-6 col-xs-12 flex flex-center">
                  <q-img
                    :src="fotoUrl"
                    spinner-color="white"
                    style="height: 100px; max-width: 110px"
                  />
                </div>
              </div>
                <q-card-actions align="right">
                  <q-btn label="Cancelar" type="reset" color="negative"   @click="EditarUsuario = false, limpiarRegistro()" />
                  <q-btn label="Guardar" type="submit" color="positive" class="q-ml-sm" />
                </q-card-actions>
              </q-form>
          </q-card-section>
        </q-card>
    </q-dialog>

</template>

<script>
import { defineComponent,ref,watch,onBeforeMount} from 'vue';
import { exportFile, useQuasar} from 'quasar'
import {api} from '../../../boot/axios.js'
import { useStore } from 'vuex';
import moment from "moment/moment";
import jsPDF from 'jspdf'


const columnsusuario = [

                { name: 'empleado', align: 'center', label: 'Nombre de Empleado', field: 'empleado' },
                { name: 'usuario', align: 'center', label: 'Usuario', field: 'usuario', sortable: true, },
                { name: 'email', align: 'center', label: 'Email de usuario', field: 'email', sortable: true, },
                { name: 'foto', align: 'center', label: 'Foto del usuario', field: 'foto', sortable: true, },
                { name: 'estatus', align: 'center', label: 'Estatus del usuario', field: 'estatus', sortable: true, },
                { name: 'id', align: 'center', label: 'Opciones', field: 'id' },

            ]


export default defineComponent({
  name: 'TemplateUsuario',

  setup(){
    const $q = useQuasar()
    const store = useStore()
    //Variables de guardado y edición
    const idusuario = ref('')
    const NombreEmpleado = ref()
    const nombreUsuario = ref('')
    const nombreArea = ref('')
    const telUsuario = ref('')
    const emailUsuario = ref('')
    const fotoUsuario = ref()
    const itemsEmpleado = ref([])
    const OpcionesFiltro = ref([])
    const ListaPermiso = ref([])
    const idEmpleado = ref('')
    const fotoUrl = ref('')
    let Etiqueta = ref ('')
    //---------------------------------------------------------------------------//
    //
    const textbuscar = ref('')
    const rowsusuario = ref([])
    const idEditarArea = ref("")
    const editarArea = ref("")
    const loading = ref(true)
    const RegistroUsuario = ref(false)
    const PRegistrar = ref(false)
    const PActualizar = ref(false)
    const PEliminar = ref(false)
    const PLeer = ref(false)
    const EditarUsuario = ref(false)
    const pagination = ref({
        page: 1,
        rowsPerPage: 10,
        sortBy: 'name',
        descending: false,
        }
    )
    onBeforeMount (async() =>{
         const Lista= store.getters['auth/PermisosObtenidos']
         const filtro = Lista.find(elemento => elemento.nombre === "UsuariosIEEN")
         ListaPermiso.value= filtro
         console.log("Este es el listado de los permisos de este modulo", ListaPermiso.value)
         const {registrar,actualizar,eliminar,leer} = ListaPermiso.value
         PRegistrar.value = registrar
         PActualizar.value = actualizar
         PEliminar.value = eliminar
         PLeer.value = leer
         console.log("Este es el registro",registrar)
    })

    const cargaImagen = async() =>{
      let img = new Image()
      img.src = require('../../../assets/LOGO.png')
      return(img)
    }

    const ReporteUsuario = async(usr,psw, tipo) =>{
      let now = moment().format("DD/MM/YYYY");
      let nombre = null
      if(tipo == ""){
        const{label} = NombreEmpleado.value
        nombre = label
      }else{
        nombre = tipo
      }

      let resp = await cargaImagen()
      const doc = new jsPDF();
      doc.addImage(resp, 'png', 10, 3, 35, 20)
      doc.addImage(resp, 'png', 10, 138, 35, 20)
        doc.rect(10, 25, 190, 90);
        doc.rect(10, 160, 190, 110);
        doc.setFont("times", "normal");
        doc.setFontSize(15)
        doc.text("ACUSE DE RECIBO DE LA CUENTA DE ACCESO AL \n" + "UNIVERSO IEEN", 105, 30, null, null, "center");
        doc.text("DATOS DE LA CUENTA DE ACCESO AL \n" + "UNIVERSO IEEN", 105, 165, null, null, "center");
        //doc.rect(10, 130, 190, 110);
        doc.setDrawColor(0);
        doc.setFillColor(236, 231, 230);
        doc.rect(40, 45, 130, 7, "F");
        doc.rect(40, 65, 130, 7, "F");
        doc.setFontSize(12)
        doc.setFont("times", "normal");
        doc.text(nombre, 105, 49, null, null, "center");
        doc.text("Nombre", 105, 55, null, null, "center");
        doc.text(usr, 105, 69, null, null, "center");
        doc.text("Nombre de usuario", 105, 75, null, null, "center");
        doc.setFontSize(8)
        doc.text("Le informamos que la Unidad Técnica de Informática y Estadística, así como las demás áreas del Instituto \n"
        + "nunca le solicitarán su contraseña por teléfono o por correo electrónico. \n" +
        "Ratifico entender y acepto las políticas de uso de la cuenta de acceso al sistema asignado.", 105, 85, null, null, "center");
        doc.setFontSize(12)
        doc.text("Firma", 15, 110);
        doc.line(30, 110, 90, 110);
        doc.text("Fecha " + now, 195, 110, null, null, "right");
        doc.setDrawColor(0);
        doc.setFillColor(236, 231, 230);
        doc.rect(40, 180, 130, 7, "F");
        doc.rect(40, 195, 130, 7, "F");
        doc.rect(40, 210, 130, 7, "F");
        doc.rect(40, 225, 130, 7, "F");
        doc.setFontSize(12)
        doc.setFont("times", "normal");
        doc.text(nombre, 105, 184, null, null, "center");
        doc.text("Titular", 105, 190, null, null, "center");
        doc.text(usr, 105, 199, null, null, "center");
        doc.text("Nombre de usuario", 105, 205, null, null, "center");
        doc.text(psw, 105, 214, null, null, "center");
        doc.text("Contraseña", 105, 220, null, null, "center");
        doc.text("http://sistema.ieenayarit.org:9271/", 105, 229, null, null, "center");
        doc.text("Dirección de acceso al sistema", 105, 235, null, null, "center");
        doc.setFontSize(8)
        doc.text("Para realizar el cambio de contraseña: \n" +"Le informamos que la Unidad Técnica de Informática y Estadística, así como las demás áreas del Instituto \n"
        + "nunca le solicitarán su contraseña por teléfono o por correo electrónico. \n" +
        "Ratifico entender y acepto las políticas de uso de la cuenta de acceso al sistema asignado.", 105, 250, null, null, "center");
        doc.setLineDash([2.5]);
        doc.line(5, 130, 205, 130);

        doc.save( nombre +".pdf");
        console.log("Si entro al reporte")
    }

    // Este es el metodo para listar en tabla
    const getAreas = async () => {
      rowsusuario.value = []
      var ListaEmpleados = await api.get('/Empleados',{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}
          })
      var Empleado = ListaEmpleados.data.data
      api.get('/Usuarios',{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}
          }).then(res => {
        let {data} = res.data
        data.forEach(reg => {
             let filtro = Empleado.find(elemento => elemento.id === reg.empleado_Id)
             if(filtro != undefined){
            let obj = {
              "id":reg.id,
              "usuario":reg.userName,
              "email":reg.email,
              "foto":reg.foto_Url,
              "empleado": filtro.nombres +" "+filtro.apellido_Paterno+" "+ filtro.apellido_Materno,
              "estatus": reg.estatus
            };
            rowsusuario.value.push(obj)
            }else if(reg.userName === "Admin.IEEN"){
              let obj = {
              "id":reg.id,
              "usuario":reg.userName,
              "email":reg.email,
              "foto":reg.foto_Url,
              "empleado": "Super Usuario UTIE",
              "estatus": reg.estatus
            };
            rowsusuario.value.push(obj)

            }
        })
      })
      loading.value = false
    }
    getAreas()

    const RegistrarUsuario = async() => {
      RegistroUsuario.value = true
      itemsEmpleado.value =[]
      const respuesta = await api.get('/Empleados',{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}})
      let{data} = respuesta.data;
      const usua = await api.get('/Usuarios',{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}})
      let usuario = usua.data.data
      data.forEach((item)=>{
        let filtro = usuario.find(elemento => elemento.empleado_Id === item.id)
        if(filtro === undefined){
          itemsEmpleado.value.push({
            label: item.nombres +" "+item.apellido_Paterno +" "+ item.apellido_Materno ,
            value: item.id
          })
        }
      })
      OpcionesFiltro.value = itemsEmpleado.value
    }

    const EditarUsuarioMetodo = function(id){
       EditarUsuario.value = true
       let valor = 0
      api.get('/Usuarios/'+id,{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}
          }).then(function(res) {
        let {data} = res.data
            idusuario.value = data.id
            nombreUsuario.value = data.userName
            telUsuario.value = data.phoneNumber
            emailUsuario.value = data.email
            fotoUrl.value = data.foto_Url
            idEmpleado.value = data.empleado_Id
              api.get('/Empleados/'+data.empleado_Id, {headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}
          }).then(function(respuesta){
                let {data} = respuesta.data;
                console.log(data)
                Etiqueta.value = data.nombres +" " + data.apellido_Paterno + " " + data.apellido_Materno
              });
      })


    }

    const ReenviarUser =  async(id) =>{
      $q.loading.show()
      let resp = await api.get('/Usuarios/ReenviarUsr/'+id,{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}})
      let {data, success} = resp.data
      if(success == true){
        $q.notify({
        type: 'positive',
        message: data,
        position: 'top-right',
        progress: true,
        })
      }else{
        $q.notify({
        type: 'negative',
        message: data,
        position: 'top-right',
        progress: true,
        })
      }
      $q.loading.hide()
    }

    const ReenviarComprobante = async(id) =>{
      $q.loading.show()
      let filtro = rowsusuario.value.find(x => x.id == id)
      console.log(filtro)
      const resp = await api.get(`/Usuarios/ConsultaPass/${id}`,{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}})
      let {data,success} = resp.data
      await ReporteUsuario(filtro.usuario, data , filtro.empleado)
      console.log(success, data)
      $q.loading.hide()
    }

    const DeshabilitarUsuario = async(id) =>{
      $q.dialog({
        title: 'Deshabilitar usuario',
        icon: 'Warning',
        ok:{
          color: 'positive',
          label: 'Aceptar'
        },
        cancel:{
          color: 'negative',
          label: 'Cancelar'
        },
        message: '¿Esta seguro de deshabilitar este usuario?',
        persistent: true
      }).onOk(async () =>{
        $q.loading.show()
        const resp = await api.get(`/Usuarios/Bloquear/${id}`,{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}})
        let{data,success} = resp.data
          if(resp.status == 200 && success == true)
          {
              $q.notify({
                type: 'positive',
                message: data,
                position: 'top-right',
                progress: true,
              })
              getAreas()

          }else{
            $q.notify({
              type: 'negative',
              message: data,
              position: 'top-right',
              progress: true
            })
          }
        $q.loading.hide()
      })

    }

    const HabilitarUsuario = async(id) =>{
      $q.dialog({
        title: 'Habilitar usuario',
        icon: 'Warning',
        ok:{
          color: 'positive',
          label: 'Aceptar'
        },
        cancel:{
          color: 'negative',
          label: 'Cancelar'
        },
        message: '¿Esta seguro de habilitar este usuario?',
        persistent: true
      }).onOk(async () =>{
        $q.loading.show()
        const resp = await api.get(`/Usuarios/Desbloquear/${id}`,{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}})
        let{data,success} = resp.data
          if(resp.status == 200 && success == true)
          {
              $q.notify({
                type: 'positive',
                message: data,
                position: 'top-right',
                progress: true,
              })
              getAreas()

          }else{
            $q.notify({
              type: 'negative',
              message: data,
              position: 'top-right',
              progress: true
            })
          }
        $q.loading.hide()
      })

    }

    const limpiarRegistro = function(){
      itemsEmpleado.value =[]
      idusuario.value = ""
      telUsuario.value=""
      emailUsuario.value=""
      fotoUsuario.value=""
      nombreUsuario.value =""
      NombreEmpleado.value = ""
    }

    watch(NombreEmpleado,(nuevoValor, viejoValor) => {
      if(nuevoValor != null){
        if(nuevoValor.value != undefined){
           api.get('/Empleados/'+nuevoValor.value,{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}}).then(function(res) {
            let {data} = res.data
            let cadenaNombre = data.nombres
            let firstname = cadenaNombre.split(" ")
            let apellido = data.apellido_Paterno
            let recorte = apellido.replace(/\s+/g,'');
            nombreUsuario.value = firstname[0].normalize("NFD").replace(/[\u0300-\u036f]/g, "") + "." + recorte.normalize("NFD").replace(/[\u0300-\u036f]/g, "") + "." + data.id
            emailUsuario.value = data.email
            telUsuario.value = data.telefono
          });
        }
      }
      else{
        idusuario.value = ""
        telUsuario.value=""
        emailUsuario.value=""
        fotoUsuario.value=""
        nombreUsuario.value =""
      }
    })

    return{
       // Variables de guardado y edición
       nombreArea,
       nombreUsuario,
       telUsuario,
       emailUsuario,
       fotoUsuario,
       idusuario,
       idEmpleado,
       NombreEmpleado,
       itemsEmpleado,
       textbuscar,
       editarArea,
       idEditarArea,
       columnsusuario,
       rowsusuario,
       ReporteUsuario,
       RegistroUsuario,
       EditarUsuario,
       RegistrarUsuario,
       ReenviarUser,
       ReenviarComprobante,
       DeshabilitarUsuario,
       HabilitarUsuario,
       fotoUrl,
       PRegistrar,
       PActualizar,
       PEliminar,
       PLeer,
       cargaImagen,
       //DeleteUsuario,
       pagination,
       loading,
       limpiarRegistro,
       EditarUsuarioMetodo,
       Etiqueta,
       OpcionesFiltro,

      //MEtodo submit para guardar registro
       async onSubmit (){
          $q.loading.show()
          const{value} = NombreEmpleado.value
          const formData = new FormData();
            formData.append("UserName", nombreUsuario.value)
            formData.append("Email", emailUsuario.value)
            formData.append("PhoneNumber", telUsuario.value)
            formData.append("Foto", fotoUsuario.value)
            formData.append("Tipo_Usuario", "I")
            formData.append("Empleado_Id", value)
          api.post("/Usuarios",formData,{headers:{'Content-Type': 'multipart/form-data','Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}
          }).then(function (respuesta){
            console.log("Este es el registro del usuario",respuesta)
              let{data,success,password} = respuesta.data
            if(respuesta.status == 200 && success == true){

                $q.notify({
                  type: 'positive',
                  message: data,
                  position: 'top-right',
                  progress: true,
                })
                ReporteUsuario(nombreUsuario.value, password, "");
                loading.value = true
                rowsusuario.value = [  ]
                getAreas()
                loading.value = false
                RegistroUsuario.value = false
               // var pdf = new jsPDF();
               // pdf.text(password,10,10)
               // pdf.save('prueba.pdf')

                limpiarRegistro()
              $q.loading.hide()

            }else{
              $q.notify({
                type: 'negative',
                message: data,
                position: 'top-right',
                progress: true
              })
             $q.loading.hide()
            }
          })
       },


      //Metodo edit para editar los registros
        onEdit(){
          $q.loading.show()

          const idT = idusuario.value;
          api.put("/Usuarios/"+idT,{
              userName : nombreUsuario.value,
              email: emailUsuario.value,
              phoneNumber : telUsuario.value,
              foto: fotoUrl.value,
              Tipo_Usuario: "I",
              empleado_Id: idEmpleado.value,
          },{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}}).then(function (respuesta){
            let{data,success} = respuesta.data
            if(respuesta.status == 200 && success == true){
              $q.notify({
                type: 'positive',
                message: data,
                position: 'top-right',
                progress: true,
              })
              loading.value = true
              rowsusuario.value = [  ]
              getAreas()
              loading.value = false
              EditarUsuario.value = false
              limpiarRegistro()
             $q.loading.hide()
            }else{
              $q.notify({
                type: 'negative',
                message: data,
                position: 'top-right',
                progress: true
              })
               $q.loading.hide()
            }
          })
          },

       exportTable () {
          const content = [columnsusuario.map(col => wrapCsvValue(col.label))].concat(
          rowsusuario.value.map(row => columnsusuario.map(col => wrapCsvValue(
              typeof col.field === 'function'
              ? col.field(row)
              : row[ col.field === void 0 ? col.name : col.field ],
              col.format
          )).join(','))
          ).join('\r\n')

          const status = exportFile(
          'table-export.csv',
          content,
          'text/csv'
          )

          if (status !== true) {
          $q.notify({
              message: 'Archivo no se pudo descargar...',
              color: 'negative',
              icon: 'warning',
              position: 'top-right'
          })
          }
      },
      filterFn (val, update) {
        if (val === '') {
          update(() => {
            itemsEmpleado.value = OpcionesFiltro.value

            // here you have access to "ref" which
            // is the Vue reference of the QSelect
          })
          return
        }

        update(() => {
          const needle = val.toLowerCase()
          itemsEmpleado.value = OpcionesFiltro.value.filter(v => v.label.toLowerCase().indexOf(needle) > -1)
        })
      },

    }
    function wrapCsvValue (val, formatFn) {
      let formatted = formatFn !== void 0
          ? formatFn(val)
          : val

      formatted = formatted === void 0 || formatted === null
          ? ''
          : String(formatted)

      formatted = formatted.split('"').join('""')
      /**
       * Excel accepts \n and \r in strings, but some other CSV parsers do not
       * Uncomment the next two lines to escape new lines
       */
      // .split('\n').join('\\n')
      // .split('\r').join('\\r')

      return `"${formatted}"`
    }
  },

})
</script>
