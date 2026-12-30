import {mergeNWlogs} from '../utils/mergeNWLogs';

export default async function globalteardown() {
    console.log('');
    console.log('===========================');
    console.log('Running global teardown');
    console.log('===========================');

    mergeNWlogs();

    console.log('');
    console.log('===========================');
    console.log('Global teardown completed');
    console.log('===========================');


}