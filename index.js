const si = require("systeminformation")
const axios = require("axios")
const { machineIdSync } = require("node-machine-id")
const machineId = machineIdSync()
async function GetInfo() {
    const system = await si.system()
    const cpu = await si.cpu()
    const mem = await si.mem()
    const disk = await si.diskLayout()
    const os = await si.osInfo()

    const totalRam = (mem.total / (1024 ** 3)).toFixed(2)
    const layout = await si.memLayout()

    const totalFisico = layout.reduce((acc, ram) => {
        return acc + ram.size
    }, 0)
    const ramTotalfisico = (
        totalFisico / (1024 ** 3)
    ).toFixed(2)

    const storage = await si.fsSize()
    const cpuLoad = await si.currentLoad()

const usoCpu = cpuLoad.currentLoad.toFixed(1)
   const ipconfig = await si.networkInterfaces()
   console.log(ipconfig)

const data = {

    machine_id: machineId,

    pc_nome: system.model,

    fabricante: system.manufacturer,

    processador: cpu.brand,
   ipconfig: ipconfig.map(d => ({
       mac: d.mac,
       ip: d.ip4
   })),
    cpu_load: usoCpu,
    storage: storage.map(d => ({
        
    nome: d.fs,

    tipo: d.type,

    total: `${(d.size / (1024 ** 3)).toFixed(2)} GB`,

    usado: `${(d.used / (1024 ** 3)).toFixed(2)} GB`,

    livre: `${((d.size - d.used) / (1024 ** 3)).toFixed(2)} GB`,

    porcentagem: `${d.use}%`

    })),
   

   


    ram: `${ramTotalfisico} GB`,


    armazenamento: disk.map(d => ({
        nome: d.name,
        tipo: d.type,
        tamanho: `${(d.size / (1024 ** 3)).toFixed(2)} GB`
    })),

    sistema: os.distro,

    online: true
}

    try{
    const response = await axios.post(
        "http://localhost:3000/api/agent",
        data
    )
    console.log(response.data)
}catch(error){
    console.log(error)
}
  


}



GetInfo()
setInterval(() => {
    GetInfo()
}, 10000)

