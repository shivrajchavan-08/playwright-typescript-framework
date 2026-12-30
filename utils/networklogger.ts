import {createObjectCsvWriter} from 'csv-writer';
import fs from 'fs';
import path from 'path';


interface Networkrecord {
    url: string;
    method: string;
    status: number;
    timestamp: string 

}
const outputdir = path.resolve('test-artifacts/network');
// const outputFile = path.join(outputdir, 'global_network_log.csv')


export function setupeNetworkLogger(page:any){
    if(!fs.existsSync(outputdir)){
        fs.mkdirSync(outputdir,{recursive: true} )
    }
    //  if (fs.existsSync(outputFile)) {
    //     fs.unlinkSync(outputFile);
    // }

    const workerId = process.pid;
    const outputFile = path.join(outputdir, `network_log_${workerId}.csv`)

    const csvwriter = createObjectCsvWriter({
        path:outputFile,
        header: [
            {id:'url', title:'URL'},
            {id:'method', title:'Method'},
            {id: 'status', title:'Status'},
            {id: 'timestamp', title: 'TimeStamp'}
        ],
        append:false,
    })

    page.on('response', async(response: any) =>{
        const record: Networkrecord = {
            url:        response.url(),
            method:     response.request().method(),
            status:     response.status(),
            timestamp:  new Date().toISOString()     
        };

        try{
            await csvwriter.writeRecords([record])
        }
        catch (error){
            console.warn('Failed to load network record:', error);


        }
        
    })
}


