<template>
          <!-- Aqui inicia el template con la tabla -->
  <div class="row q-pa-sm q-gutter-md">
    <div class="col-lg-12 col-md-12 col-sm-12">
        <q-btn v-show="PRegistrar" class="q-ma-sm" color="purple-ieen" icon-right="add_circle_outline" label="Agregar nuevo" @click="RegistrarPermiso"/>
          <q-table
            class="col-lg-12 col-md-12 col-sm-12"
              v-show="PLeer"
              title="Registro de sistemas"
              :rows="rowsusuario"
              :columns="columnsusuario"
              :filter="textbuscar"
              row-key ="id"
              color="purple-ieen"
              :loading="loading"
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
                <q-btn flat round color="purple-ieen" icon="archive" @click="exportTable"/>
              </template >
              <template v-slot:body ="props">
                <q-tr :props="props">
                  <q-td
                    v-for="col in props.cols"
                    :key="col.name"
                    :props="props"
                  >

                  <q-btn v-if="col.name==='id'" v-show="PActualizar" flat round color="purple-ieen" icon="edit" @click="EditarPerfilMetodo(col.value)">
                    <q-tooltip>
                      editar registro
                    </q-tooltip>
                  </q-btn>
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
          <div class="text-h6">Registro de permisos por modulos por perfil</div>
        </q-card-section>
        <q-card-section>
          <q-form
            @submit="onSubmit"
            >
              <div class="row items-start">
                <div class="col-lg-6 col-md-6 col-sm-6 col-xs-12">
                  <q-select
                  class="q-pa-xs"
                    filled
                    v-model="NombreEmpleado"
                    :options="itemsEmpleado"
                    label="Listado de perfiles"
                    lazy-rules
                    :rules="[val => !!val || 'Por favor seleccione un perfil']"
                  />
                </div>
                <div class="col-lg-6 col-md-6 col-sm-6 col-xs-12">
                  <q-select
                  class="q-pa-xs"
                    filled
                    v-model="NombreSistema"
                    :options="itemsSis"
                    label="Listado de sistemas con acceso al perfil"
                    lazy-rules

                  />
                </div>
              </div> <br/>
              <div class="text-subtitle2">{{EtiquetaPerfilNoRegistrados}}</div><br/>
               <div class="row items-start">
                <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12 q-gutter-sm text-center">
                    {{TodoNuevoLabel}}
                    <q-checkbox v-show="TodoNuevoVer" v-model="TodoNuevo"  checked-icon="task_alt" unchecked-icon="highlight_off" :true-value="true" :false-value="false"/>
                </div>
              </div>
              <div class="row items-start" v-for=" item in itemModuloNuevo" :key="item.value">
                <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12 text-weight-bolder text-center">
                  {{item.modulo}}
                </div>
                <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
                   <div class="q-gutter-sm text-center">
                     <q-checkbox left-label v-model="item.create" label="Registrar" checked-icon="task_alt" unchecked-icon="highlight_off" :true-value="true" :false-value="false"/>
                     <q-checkbox left-label v-model="item.update" label="Actualizar" checked-icon="task_alt" unchecked-icon="highlight_off" :true-value="true" :false-value="false"/>
                     <q-checkbox left-label v-model="item.delete" label="Eliminar" checked-icon="task_alt" unchecked-icon="highlight_off" :true-value="true" :false-value="false"/>
                     <q-checkbox left-label v-model="item.read" label="Lectura" checked-icon="task_alt" unchecked-icon="highlight_off" :true-value="true" :false-value="false"/>
                    </div>
                  <q-input v-show="false" v-model="item.modulo_Id"/>

                </div>
              </div>
              <div class="text-subtitle2">{{EtiquetaPerfilRegistrados}}</div><br/>
               <div class="row items-start">
                <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12 q-gutter-sm text-center">
                    {{TodoLabel}}
                    <q-checkbox v-show="TodoVer" v-model="Todo"  checked-icon="task_alt" unchecked-icon="highlight_off" :true-value="true" :false-value="false"/>
                </div>
              </div>
              <div class="row items-start" v-for=" item in itemModulo" :key="item.value">
                <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12 text-weight-bolder text-center">
                  {{item.modulo}}
                </div>
                <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
                  <div class="q-gutter-sm text-center">
                     <q-checkbox left-label v-model="item.create" label="Registrar" checked-icon="task_alt" unchecked-icon="highlight_off" :true-value="true" :false-value="false"/>
                     <q-checkbox left-label v-model="item.update" label="Actualizar" checked-icon="task_alt" unchecked-icon="highlight_off" :true-value="true" :false-value="false"/>
                     <q-checkbox left-label v-model="item.delete" label="Eliminar" checked-icon="task_alt" unchecked-icon="highlight_off" :true-value="true" :false-value="false"/>
                     <q-checkbox left-label v-model="item.read" label="Lectura" checked-icon="task_alt" unchecked-icon="highlight_off" :true-value="true" :false-value="false"/>
                  </div>
                  <q-input v-show="false" v-model="item.modulo_Id"/>
                  <q-input v-show="false" v-model="item.idRegistro"/>

                </div>
              </div>
              <q-card-actions align="right">
                <q-btn label="Cerrar" type="reset" color="negative"   @click="RegistroUsuario = false, limpiarRegistro()" />
                <q-btn label="Guardar" type="submit" color="positive" class="q-ml-sm" />
              </q-card-actions>
          </q-form>
        </q-card-section>
      </q-card>
    </q-dialog>

       <!-- Dilog pata la edición del tipo de area -->
    <q-dialog v-model="EditarPerfil" persistent transition-show="scale" transition-hide="scale">
        <q-card style="width: 800px; max-width: 80vw;">
          <q-card-section class="q-pb-xs">
            <div class="text-h6">Editar permisos por perfil</div>
          </q-card-section >
          <div class="q-pa-xs">
            <h5 class="text-center">{{Etiqueta}}</h5>
         </div>
          <q-card-section class="q-pb-xs q-pt-xs">
            <q-form
                @submit="onEdit"
            >
            <div class="row items-start">
              <div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">
                <q-select
                  filled
                  v-model="NombreSistema"
                  :options="itemsSis"
                  label="Listado de sistemas con acceso el perfil"
                  lazy-rules
                />
              </div>
            </div> <br/>
            <div class="text-subtitle2">{{EtiquetaPerfilNoRegistrados}}</div><br/>
            <div class="row items-start">
              <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12 q-gutter-sm text-center">
                  {{TodoNuevoLabel}}
                  <q-checkbox v-show="TodoNuevoVer" v-model="TodoNuevo"  checked-icon="task_alt" unchecked-icon="highlight_off" :true-value="true" :false-value="false"/>
              </div>
            </div><br/>
            <div class="row items-start" v-for=" item in itemModuloNuevo" :key="item.value">
              <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12 text-weight-bolder text-center">
                  {{item.modulo}}
              </div>
              <div class="col-lg-8 col-md-8 col-sm-12 col-xs-12">
                <div class="q-gutter-sm text-center">
                     <q-checkbox left-label v-model="item.create" label="Registrar" checked-icon="task_alt" unchecked-icon="highlight_off" :true-value="true" :false-value="false"/>
                     <q-checkbox left-label v-model="item.update" label="Actualizar" checked-icon="task_alt" unchecked-icon="highlight_off" :true-value="true" :false-value="false"/>
                     <q-checkbox left-label v-model="item.delete" label="Eliminar" checked-icon="task_alt" unchecked-icon="highlight_off" :true-value="true" :false-value="false"/>
                     <q-checkbox left-label v-model="item.read" label="Lectura" checked-icon="task_alt" unchecked-icon="highlight_off" :true-value="true" :false-value="false"/>
                    </div>
                  <q-input v-show="false" v-model="item.modulo_Id"/>
                  <!--<q-input v-show="false" v-model="item.idReg"/>-->
                </div>
              </div>
               <div class="text-subtitle2">{{EtiquetaPerfilRegistrados}}</div> <br/>
                <div class="row items-start">
                  <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12 q-gutter-sm text-center">
                    {{TodoLabel}}
                    <q-checkbox v-show="TodoVer" v-model="Todo"  checked-icon="task_alt" unchecked-icon="highlight_off" :true-value="true" :false-value="false"/>
                  </div>
              </div><br/>
              <div class="row items-start" v-for=" item in itemModulo" :key="item.value">
                <div class="col-lg-4 col-md-4 col-sm-12 col-xs-12 text-weight-bolder text-center">
                  {{item.modulo}}
                </div>
                <div class="col-lg-7 col-md-7 col-sm-11 col-xs-11">
                   <div class="q-gutter-sm">
                     <q-checkbox left-label v-model="item.create" label="Registrar" checked-icon="task_alt" unchecked-icon="highlight_off" :true-value="true" :false-value="false"/>
                     <q-checkbox left-label v-model="item.update" label="Actualizar" checked-icon="task_alt" unchecked-icon="highlight_off" :true-value="true" :false-value="false"/>
                     <q-checkbox left-label v-model="item.delete" label="Eliminar" checked-icon="task_alt" unchecked-icon="highlight_off" :true-value="true" :false-value="false"/>
                     <q-checkbox left-label v-model="item.read" label="Lectura" checked-icon="task_alt" unchecked-icon="highlight_off" :true-value="true" :false-value="false"/>
                    </div>
                  <q-input v-show="false" v-model="item.modulo_Id"/>
                  <q-input v-show="false" v-model="item.idRegistro"/>
                </div>
                <div class="col-lg-1 col-md-1 col-sm-1 col-xs-1">
                <q-btn  flat round color="purple-ieen" icon="delete" @click="DeletePerfil(item.idRegistro, item.perfil)">
                      <q-tooltip>
                        Borrar registro
                      </q-tooltip>
                </q-btn>
                </div>
              </div>
                <q-card-actions align="right">
                  <q-btn label="Cerrar" type="reset" color="negative"   @click="EditarPerfil = false, limpiarRegistro()" />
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


const columnsusuario = [
                { name: 'nombre', align: 'center', label: 'Nombre del perfil', field: 'nombre', sortable: true, },
                { name: 'descripcion', align: 'center', label: 'Descrición del perfil', field: 'descripcion', sortable: true, },
                { name: 'id', align: 'center', label: 'Opciones', field: 'id' },

            ]


export default defineComponent({
  name: 'TemplatePerModulosPerfil',

  setup(){
    const $q = useQuasar()
    const store = useStore()
    //Variables de guardado y edición
    const idsperfil = ref('')
    const nombrePerfil = ref('')
    const siglasSistema = ref('')
    const logoSistema = ref()
    var totalPerfil = 1
    const descripcionPerfil = ref('')
    const NombreEmpleado = ref()
    const itemsEmpleado = ref([])
    const NombreSistema = ref()
    let itemsSis = ref([])
    const SistemasPerfil = ref([])
    const SistemasTotal = ref([])
    let itemSistema = ref([])
    let itemModuloNuevo = ref([])
    let itemModulo = ref([])
    const UsuariosRe = ref([])
    let Etiqueta = ref ('')
    let EtiquetaPerfilRegistrados = ref('')
    let EtiquetaPerfilNoRegistrados = ref('')
    let conteo = 0
    const nameModelo = ref([])


    //---------------------------------------------------------------------------//
    //
    const PRegistrar = ref(false)
    const PActualizar = ref(false)
    const PEliminar = ref(false)
    const PLeer = ref(false)
    let Todo = ref(false)
    let TodoNuevo = ref(false)
    let TodoVer = ref (false)
    let TodoNuevoVer = ref(false)
    let TodoLabel = ref('')
    let TodoNuevoLabel = ref('')
    const ListaPermiso = ref([])
    const textbuscar = ref('')
    const rowsusuario = ref([])
    const loading = ref(true)
    const RegistroUsuario = ref(false)
    const EditarPerfil = ref(false)
    const pagination = ref({
        page: 1,
        rowsPerPage: 10,
        sortBy: 'name',
        descending: false,
        }
    )
    // Este es el metodo para listar en tabla

     onBeforeMount (async() =>{
         const Lista= store.getters['auth/PermisosObtenidos']
         const filtro = Lista.find(elemento => elemento.nombre === "PermisosPerfil")
         ListaPermiso.value= filtro
         console.log("Este es el listado de los permisos de este modulo", ListaPermiso.value)
         const {registrar,actualizar,eliminar,leer} = ListaPermiso.value
         PRegistrar.value = registrar
         PActualizar.value = actualizar
         PEliminar.value = eliminar
         PLeer.value = leer
         console.log("Este es el registro",registrar)
    })
    const getAreas = async () => {
      rowsusuario.value = []
      loading.value = true
        const res = await api.get('/Perfiles',{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}})
        let {data} = res.data
        data.forEach(reg => {
          let obj = {
            "id":reg.id,
            "nombre":reg.nombre,
            "descripcion":reg.descripción,
          };
          rowsusuario.value.push(obj)
        })
      loading.value = false
    }
    getAreas()


    const EditarPerfilMetodo = async (id) =>{
      EditarPerfil.value = true
      idsperfil.value = id
      itemsSis.value = []
      NombreEmpleado.value = ""
      const perf = await api.get('/perfiles/'+id,{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}})
      let perfil = perf.data.data;
      Etiqueta.value = perfil.nombre
      NombreEmpleado.value = perfil.id
      NombreSistema.value = ""
      const resp = await api.get('/SistemasPerfiles/ByPerfil/'+id,{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}})
      let{data} = resp.data;
      const respuesta = await api.get('/Sistemas',{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}})
      let datos = respuesta.data.data;
      datos.forEach((item)=>{
        let filtro = data.find(elemento => elemento.sistema_Id === item.id)
        if(filtro != undefined){
          itemsSis.value.push({
            value: item.id,
            label: item.nombre
          })
        }
      })
    }

     const RegistrarPermiso = async  () => {
      RegistroUsuario.value = true
      itemsEmpleado.value =[]
      const respuesta = await api.get('/perfiles',{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}})
        let{data} = respuesta.data;
        data.forEach((item)=>{
          itemsEmpleado.value.push({
              label: item.nombre,
              value: item.id
          });
        })
    }

    watch(NombreEmpleado,(nuevoValor, viejoValor) => {
      if(nuevoValor.value != undefined){
          itemModuloNuevo.value = []
          itemModulo.value = []
          EtiquetaPerfilRegistrados.value = ""
          EtiquetaPerfilNoRegistrados.value = ""
          metodoSistema(nuevoValor.value);
      }


    })

    const metodoSistema = async (id) =>  {
      itemsSis.value = []
      NombreSistema.value = ""
      TodoLabel.value = ""
        TodoNuevoLabel.value = ""
        Todo.value = false
        TodoNuevo.value = false
        TodoVer.value = false
        TodoNuevoVer.value = false
      const resp = await api.get('/SistemasPerfiles/ByPerfil/'+id,{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}})
      let{data} = resp.data;
      const respuesta = await api.get('/Sistemas',{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}})
      let datos = respuesta.data.data;
      datos.forEach((item)=>{
        let filtro = data.find(elemento => elemento.sistema_Id === item.id)
        if(filtro != undefined){
          itemsSis.value.push({
            value: item.id,
            label: item.nombre
          })
        }
      })
    }

    watch(NombreSistema,(nuevoValor, viejoValor) => {
      if(nuevoValor.value != undefined){
        MetodoModulos(nuevoValor.value);


      }
    })
    const MetodoModulos = async (id) =>  {
      console.log("Este es el valor del empleado ",NombreEmpleado.value)
      let {value} = NombreEmpleado.value
      if(value === undefined){
          value = NombreEmpleado.value
      }
      itemModuloNuevo.value = []
      itemModulo.value = []
      EtiquetaPerfilRegistrados.value = ""
      EtiquetaPerfilNoRegistrados.value = ""
      TodoLabel.value = ""
      TodoNuevoLabel.value = ""
      Todo.value = false
      TodoNuevo.value = false
      TodoVer.value = false
      TodoNuevoVer.value = false
      const resp = await api.get('/Modulos/BySistema/'+id,{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}})
      let{data} = resp.data;
      const modu = await api.get('/Permisos_Modulos_Perfiles/ByPerfil/'+value,{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}})
      let perfilmodulo = modu.data.data
        data.forEach((item)=>{
          let filtro = perfilmodulo.find(elemento => elemento.modulo_Id === item.id)
          if(filtro != undefined){
            itemModulo.value.push({
                modulo_Id: filtro.modulo_Id,
                modulo: filtro.modulo,
                create: filtro.registrar,
                update: filtro.actualizar,
                delete: filtro.eliminar,
                read: filtro.leer,
                perfil: filtro.perfil_Id,
                idRegistro: filtro.id
            })
          }
          else{
            itemModuloNuevo.value.push({
              modulo_Id: item.id,
              modulo: item.nombre,
              create: false,
              update: false,
              delete: false,
              read: false,
              perfil: 0,
              idRegistro: 0
            })
          }
        })
      if(itemModuloNuevo.value.length === 0)
      {
        if(itemModulo.value.length != 0)
        {
          EtiquetaPerfilRegistrados.value = "Permisos asignados a este pérfil"
          Todo.value = false
          TodoLabel.value = "Habilitar todos los permisos"
          TodoVer.value = true
        }
        else{
          EtiquetaPerfilRegistrados.value = "Este sistema no tiene modulos registrados"
          Todo.value = false
          TodoLabel.value = ""
          TodoVer.value = false
        }
      }
      else
      {
        EtiquetaPerfilNoRegistrados.value =  "Permisos aún sin asignar a este pérfil"
        TodoNuevo.value = false
          TodoNuevoLabel.value = "Habilitar todos los permisos"
          TodoNuevoVer.value = true
        if(itemModulo.value.length != 0)
        {
          EtiquetaPerfilRegistrados.value = "Permisos asignados a este pérfil"
          Todo.value = false
          TodoLabel.value = "Habilitar todos los permisos"
          TodoVer.value = true
        }
      }
    }

    watch(TodoNuevo,(nuevoValor, viejoValor) => {
      if(nuevoValor === true){
         $q.loading.show()
        let listadoNuevo = itemModuloNuevo.value
        listadoNuevo.forEach((item)=>{
          let elementoIndex = itemModuloNuevo.value.findIndex((element => element.modulo_Id == item.modulo_Id))
          itemModuloNuevo.value[elementoIndex].create = true
          itemModuloNuevo.value[elementoIndex].update = true
          itemModuloNuevo.value[elementoIndex].delete = true
          itemModuloNuevo.value[elementoIndex].read = true
        })
        TodoNuevoLabel.value = "Deshabilitar todos los permisos"
        $q.loading.hide()
      }
      else if(nuevoValor === false){
         $q.loading.show()
        let listadoNuevo = itemModuloNuevo.value
        listadoNuevo.forEach((item)=>{
          let elementoIndex = itemModuloNuevo.value.findIndex((element => element.modulo_Id == item.modulo_Id))
          itemModuloNuevo.value[elementoIndex].create = false
          itemModuloNuevo.value[elementoIndex].update = false
          itemModuloNuevo.value[elementoIndex].delete = false
          itemModuloNuevo.value[elementoIndex].read = false
        })
        TodoNuevoLabel.value = "Habilitar todos los permisos"
        $q.loading.hide()
      }
    })
    watch(Todo,(nuevoValor, viejoValor) => {
      if(nuevoValor === true){
         $q.loading.show()
        let listadoNuevo = itemModulo.value
        listadoNuevo.forEach((item)=>{
          let elementoIndex = itemModulo.value.findIndex((element => element.modulo_Id == item.modulo_Id))
          itemModulo.value[elementoIndex].create = true
          itemModulo.value[elementoIndex].update = true
          itemModulo.value[elementoIndex].delete = true
          itemModulo.value[elementoIndex].read = true
        })
        TodoLabel.value = "Deshabilitar todos los permisos"
        $q.loading.hide()
      }
      else if(nuevoValor === false){
         $q.loading.show()
        let listadoNuevo = itemModulo.value
        listadoNuevo.forEach((item)=>{
          let elementoIndex = itemModulo.value.findIndex((element => element.modulo_Id == item.modulo_Id))
          itemModulo.value[elementoIndex].create = false
          itemModulo.value[elementoIndex].update = false
          itemModulo.value[elementoIndex].delete = false
          itemModulo.value[elementoIndex].read = false
        })
        TodoLabel.value = "Habilitar todos los permisos"
        $q.loading.hide()
      }
    })

    // Este es el metodo para eliminar registro
    const DeletePerfil = function(id,reg){
      const {value} = NombreSistema.value
      $q.dialog({
        title: 'Eliminar registro',
        icon: 'Warning',
        ok:{
          color: 'positive',
          label: 'Aceptar'
        },
        cancel:{
          color: 'negative',
          label: 'Cancelar'
        },
        message: '¿Esta seguro de eliminar este perfil?',
        persistent: true
      }) .onOk (async () => {
         $q.loading.show()
          const respuesta = await api.delete('/Permisos_Modulos_Perfiles/'+id,{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}})
            let{data,success} = respuesta.data
            console.log("Este es el data", data, "Este es el success",success)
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
              MetodoModulos(value)
              //EditarPerfil.value = false
               //EditarPerfilMetodo(reg)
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
    }

    //Este es el metodo para editar registro

    const limpiarRegistro = function(){
        idsperfil.value = ""
        itemSistema.value = []
        itemModuloNuevo.value = []
        itemModulo.value = []
        EtiquetaPerfilNoRegistrados.value = ""
        EtiquetaPerfilRegistrados.value = ""
        NombreEmpleado.value=""
        NombreSistema.value =""
        itemsSis.value = []
        TodoLabel.value = ""
        TodoNuevoLabel.value = ""
        Todo.value = false
        TodoNuevo.value = false
        TodoVer.value = false
        TodoNuevoVer.value = false

    }


    return{
       // Variables de guardado y edición

       idsperfil,
       textbuscar,
       nombrePerfil,
       descripcionPerfil,
       columnsusuario,
       rowsusuario,
       RegistroUsuario,
       EditarPerfil,
       DeletePerfil,
       pagination,
       NombreEmpleado,
       itemsEmpleado,
       NombreSistema,
       itemsSis,
       loading,
       limpiarRegistro,
       EditarPerfilMetodo,
       RegistrarPermiso,
       itemSistema,
       itemModuloNuevo,
       itemModulo,
       UsuariosRe,
       Etiqueta,
       nameModelo,
       SistemasPerfil,
       SistemasTotal,
       totalPerfil,
       EtiquetaPerfilRegistrados,
       EtiquetaPerfilNoRegistrados,
        PRegistrar,
        PActualizar,
        PEliminar,
        PLeer,
        Todo,
        TodoNuevo,
        TodoLabel,
        TodoNuevoLabel,
        TodoVer,
        TodoNuevoVer,
        ListaPermiso,
      //MEtodo submit para guardar registro
       onSubmit(){
         $q.loading.show()
         const {value} = NombreEmpleado.value
          console.log(value)
          if(itemModuloNuevo.value.length === 0){
            if(itemModulo.value.length != 0){
              for(var i=0; i < itemModulo.value.length; i++){
                if(itemModulo.value[i].create === true || itemModulo.value[i].update === true || itemModulo.value[i].delete === true || itemModulo.value[i].read === true ){
                  api.put('/Permisos_Modulos_Perfiles/'+ itemModulo.value[i].idRegistro, {
                    modulo_Id: itemModulo.value[i].modulo_Id,
                    perfil_Id: itemModulo.value[i].perfil,
                    registrar: itemModulo.value[i].create,
                    actualizar: itemModulo.value[i].update,
                    eliminar: itemModulo.value[i].delete,
                    leer: itemModulo.value[i].read
                  },{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}}).then(function (respuesta){
                    let{data,success} = respuesta.data
                      if(respuesta.status == 200 && success == true){
                          $q.notify({
                            type: 'positive',
                            message: data,
                            position: 'top-right',
                            progress: true,
                          })
                      }
                      else{
                        $q.notify({
                          type: 'negative',
                          message: data,
                          position: 'top-right',
                          progress: true
                          })
                        }
                      })
                }else
                {
                  api.delete('/Permisos_Modulos_Perfiles/'+itemModulo.value[i].idRegistro,{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}}).then(function (respuesta){
                    let{data,success} = respuesta.data
                    if(respuesta.status == 200 && success == true){
                      $q.notify({
                        type: 'positive',
                        message: data,
                        position: 'top-right',
                        progress: true,
                      })
                    }
                  })
                }
              }
              loading.value = true

            getAreas()

            loading.value = false
            itemModulo.value = []
            itemModuloNuevo.value = []
            EtiquetaPerfilRegistrados.value = ""
            EtiquetaPerfilNoRegistrados.value = ""
            $q.loading.hide()

            }
            else
            {
              $q.notify({
                type: 'negative',
                message: 'Registro vacio, llene datos por favor',
                position: 'top-right',
                progress: true
              })
              $q.loading.hide()
            }
          }
          else
          {
            for(var i=0; i < itemModuloNuevo.value.length; i++){
              if(itemModuloNuevo.value[i].create === true || itemModuloNuevo.value[i].update === true || itemModuloNuevo.value[i].delete === true || itemModuloNuevo.value[i].read === true ){
                api.post("/Permisos_Modulos_Perfiles",{
                modulo_Id: itemModuloNuevo.value[i].modulo_Id,
                perfil_Id: value,
                registrar: itemModuloNuevo.value[i].create,
                actualizar: itemModuloNuevo.value[i].update,
                eliminar: itemModuloNuevo.value[i].delete,
                leer: itemModuloNuevo.value[i].read,
                },{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}}).then(function (respuesta){
                  let{data,success} = respuesta.data
                  if(respuesta.status == 200 && success == true){

                      $q.notify({
                        type: 'positive',
                        message: data,
                        position: 'top-right',
                        progress: true,
                      })
                  }
                  else{
                    $q.notify({
                      type: 'negative',
                      message: data,
                      position: 'top-right',
                      progress: true
                      })
                  }
                })
              }
            }
            if(itemModulo.value.length != 0){
              for(var i=0; i < itemModulo.value.length; i++){
                 if(itemModulo.value[i].create === true || itemModulo.value[i].update === true || itemModulo.value[i].delete === true || itemModulo.value[i].read === true ){
                  api.put('/Permisos_Modulos_Perfiles/'+ itemModulo.value[i].idRegistro,{
                    modulo_Id: itemModulo.value[i].modulo_Id,
                    perfil_Id: itemModulo.value[i].perfil,
                    registrar: itemModulo.value[i].create,
                    actualizar: itemModulo.value[i].update,
                    eliminar: itemModulo.value[i].delete,
                    leer: itemModulo.value[i].read
                  },{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}}).then(function (respuesta){
                    let{data,success} = respuesta.data
                      if(respuesta.status == 200 && success == true){
                          $q.notify({
                            type: 'positive',
                            message: data,
                            position: 'top-right',
                            progress: true,
                          })
                      }
                      else{
                        $q.notify({
                          type: 'negative',
                          message: data,
                          position: 'top-right',
                          progress: true
                          })
                        }
                      })
                }
              }
            }

            //RegistroUsuario.value = false
            loading.value = true

            getAreas()

            loading.value = false
            itemModulo.value = []
            itemModuloNuevo.value = []
            EtiquetaPerfilRegistrados.value = ""
            EtiquetaPerfilNoRegistrados.value = ""
            $q.loading.hide()

          }
          metodoSistema(value)
       },

      //Metodo edit para editar los registros
        onEdit(){
          $q.loading.show()
         const value = idsperfil.value
         if(itemModuloNuevo.value.length === 0){
            if(itemModulo.value.length != 0){
              for(var i=0; i < itemModulo.value.length; i++){
                if(itemModulo.value[i].create === true || itemModulo.value[i].update === true || itemModulo.value[i].delete === true || itemModulo.value[i].read === true ){
                  api.put('/Permisos_Modulos_Perfiles/'+ itemModulo.value[i].idRegistro,{
                    modulo_Id: itemModulo.value[i].modulo_Id,
                    perfil_Id: itemModulo.value[i].perfil,
                    registrar: itemModulo.value[i].create,
                    actualizar: itemModulo.value[i].update,
                    eliminar: itemModulo.value[i].delete,
                    leer: itemModulo.value[i].read
                  },{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}}).then(function (respuesta){
                    let{data,success} = respuesta.data
                      if(respuesta.status == 200 && success == true){
                          $q.notify({
                            type: 'positive',
                            message: data,
                            position: 'top-right',
                            progress: true,
                          })
                      }
                      else{
                        $q.notify({
                          type: 'negative',
                          message: data,
                          position: 'top-right',
                          progress: true
                          })
                        }
                      })
                }
                else
                {
                  api.delete('/Permisos_Modulos_Perfiles/'+itemModulo.value[i].idRegistro,{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}}).then(function (respuesta){
                    let{data,success} = respuesta.data
                    if(respuesta.status == 200 && success == true){
                      $q.notify({
                        type: 'positive',
                        message: data,
                        position: 'top-right',
                        progress: true,
                      })
                    }
                  })
                }
              }
              loading.value = true
              getAreas()
              loading.value = false
              itemModulo.value = []
              itemModuloNuevo.value = []
              EtiquetaPerfilRegistrados.value = ""
              EtiquetaPerfilNoRegistrados.value = ""
              $q.loading.hide()
            }
            else
            {
              $q.notify({
                type: 'negative',
                message: 'Registro vacio, llene datos por favor',
                position: 'top-right',
                progress: true
              })
              $q.loading.hide()
            }
          }
          else
          {
            for(var i=0; i < itemModuloNuevo.value.length; i++){
               if(itemModuloNuevo.value[i].create === true || itemModuloNuevo.value[i].update === true || itemModuloNuevo.value[i].delete === true || itemModuloNuevo.value[i].read === true ){
                    api.post("/Permisos_Modulos_Perfiles",{
                    modulo_Id: itemModuloNuevo.value[i].modulo_Id,
                    perfil_Id: value,
                    registrar: itemModuloNuevo.value[i].create,
                    actualizar: itemModuloNuevo.value[i].update,
                    eliminar: itemModuloNuevo.value[i].delete,
                    leer: itemModuloNuevo.value[i].read,
                    },{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}}).then(function (respuesta){
                    let{data,success} = respuesta.data
                  if(respuesta.status == 200 && success == true){

                      $q.notify({
                        type: 'positive',
                        message: data,
                        position: 'top-right',
                        progress: true,
                      })
                  }
                  else{
                    $q.notify({
                      type: 'negative',
                      message: data,
                      position: 'top-right',
                      progress: true
                      })
                    }
                })
              }
            }
            if(itemModulo.value.length != 0){
              for(var i=0; i < itemModulo.value.length; i++){
                 if(itemModulo.value[i].create === true || itemModulo.value[i].update === true || itemModulo.value[i].delete === true || itemModulo.value[i].read === true ){
                  api.put('/Permisos_Modulos_Perfiles/'+ itemModulo.value[i].idRegistro,{
                    modulo_Id: itemModulo.value[i].modulo_Id,
                    perfil_Id: itemModulo.value[i].perfil,
                    registrar: itemModulo.value[i].create,
                    actualizar: itemModulo.value[i].update,
                    eliminar: itemModulo.value[i].delete,
                    leer: itemModulo.value[i].read
                  },{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}}).then(function (respuesta){
                    let{data,success} = respuesta.data
                      if(respuesta.status == 200 && success == true){
                          $q.notify({
                            type: 'positive',
                            message: data,
                            position: 'top-right',
                            progress: true,
                          })
                      }
                      else{
                        $q.notify({
                          type: 'negative',
                          message: data,
                          position: 'top-right',
                          progress: true
                          })
                        }
                      })
                }
                else{
                   api.delete('/Permisos_Modulos_Perfiles/'+itemModulo.value[i].idRegistro,{headers:{'Authorization': 'Bearer'+' '+ $q.localStorage.getItem("token")}}).then(function (respuesta){
                    let{data,success} = respuesta.data
                    if(respuesta.status == 200 && success == true){
                      $q.notify({
                        type: 'positive',
                        message: data,
                        position: 'top-right',
                        progress: true,
                      })
                    }
                  })
                }
              }
            }

            loading.value = true
            getAreas()
            loading.value = false
            itemModulo.value = []
            itemModuloNuevo.value = []
            EtiquetaPerfilRegistrados.value = ""
            EtiquetaPerfilNoRegistrados.value = ""
            $q.loading.hide()

          }
          metodoSistema(value)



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
    }
    methods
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
