import fs from 'fs';
import path from 'path';

export function mergeNWlogs():void {
    const outputdir = path.resolve('test-artifacts/network');
    const mergedFile = path.join(outputdir, 'global_NW_log.csv');

    if (!fs.existsSync(outputdir)){
        console.log('No network folder found, skip merge')
        return;
    }

    // Find all log files in network folder

    const allfiles = fs.readdirSync(outputdir);
    const workerfiles = allfiles.filter(
        file => file.startsWith('network_log_') && file.endsWith('.csv')
    );

    if (workerfiles.length === 0){
        console.log('No workerfiles found, skipping merge');
        return;
    }

    console.log(`found ${workerfiles.length} worker file(s) to merge`);

    const firstFilepath = path.join(outputdir, workerfiles[0]);
    const firstfileContent = fs.readFileSync(firstFilepath, 'utf8');
    const allLines = firstfileContent.split('\n');
    const headerlines = allLines[0];

    fs.writeFileSync(mergedFile, headerlines + '\n', 'utf8');


    for (const workerfile of workerfiles){

        const filepath = path.join(outputdir, workerfile);
        const content = fs.readFileSync(filepath, 'utf8');
        const lines = content.split('\n');
        // only add data, no header[0]
        const datalines = lines.slice(1);
        const datacontent =datalines.filter(line => line.trim() !=='').join('\n');


        // append this data in merged file

        if (datacontent){
            fs.appendFileSync(mergedFile, datacontent + '\n', 'utf8');
        }
        
        // deleting workerfiles after merge

        fs.unlinkSync(filepath);

        console.log(`merged and deleted: ${workerfile}`);
    }

    console.log(`All logs merged into: ${mergedFile}`)
}