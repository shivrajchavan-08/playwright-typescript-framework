import {createObjectCsvWriter} from'csv-writer';
import fs from 'fs';
import path from 'path'

interface filteredNWrecord{
    url:            string;
    method:         string;
    status:         number;
    content_type:   string;
    body_preview:   string;
    timestamp:      string;
}


const outputdir = path.resolve('test-artifacts/network');
const outputfile = path.join(outputdir, 'filtered_network_record.csv')

const API_Include_pattern =  /index\.php/;
const Asset_Exclude_pattern = /\.(png|jpg|jpeg|gif|svg|css|woff|woff2|ttf|ico|js)(\?|$)/i;

export function setupfilteredNWLogger(page: any) {

    //  console.log('>>> setupFilteredNetworkLogger called'); //temerory line


    if(!fs.existsSync(outputdir)){
        fs.mkdirSync(outputdir, {recursive: true});
    }

     if (fs.existsSync(outputfile)) {
        fs.unlinkSync(outputfile);
    }



    const csvWriter = createObjectCsvWriter({
        path: outputfile,
        header:[
            {id: 'url',             title:  'URL'},
            {id: 'method',          title:  'Method'},
            {id: 'status',          title:  'Status'},
            {id: 'content_type',    title:  'Content_Type'},
            {id: 'body_preview',    title:  'Body_Preview'},
            {id: 'timestamp',       title:  'Timestamp'}
        ],
        append: false,
    });

    //  let responseCount = 0;
    //  let writtenCount  = 0;

    page.on('response', async(response: any) => {

        const url       = response.url();
        const status    = response.status();

        // console.log(`[${responseCount}] ${status} ${url}`);

        // // very loose filter — just check for 'api' anywhere
        // if (!url.includes('api')) {
        //     return;
        // }   //45, 46 53 to 58 tempory lines

        if(!API_Include_pattern.test(url)) {return;
        }

        if(Asset_Exclude_pattern.test(url)) {return;
        }

        if(status === 304) {return;
        }


        //  console.log('>>> API URL FOUND:', url);

        // // skip 304
        // if (status === 304) {
        //     console.log('>>> SKIPPED 304:', url);
        //     return;
        // }

        const contentType  = response.headers()['content-type'] ||'';
        let bodyPreview = 'N/A';

        try{
            if(contentType.includes('application/json')) {
                    const jsonBody      = await response.json();
                    const bodyString    = JSON.stringify(jsonBody);
                    bodyPreview         = bodyString.substring(0, 200)
            }
        }
        catch{
            bodyPreview  =  'Could not parse body';
        }

        const record: filteredNWrecord = {
            url:            url,
            status:         status,
            method:         response.request().method(),
            content_type:   contentType,
            body_preview:   bodyPreview,
            timestamp:      new Date().toISOString(),
        };
        

        try{
            await csvWriter.writeRecords([record]);
            // writtenCount++;
            // console.log(`>>> Written to csv(${writtenCount} total):`, url)
        }
        catch (error){
            console.warn ('failed to write filtered data:', error)
        };

    });
}