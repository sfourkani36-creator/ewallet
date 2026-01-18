import { Injectable ,Body} from '@nestjs/common';
import * as path from 'path';
import { readFile, writeFile } from 'fs/promises';

@Injectable()
export class UserService {
    async signup( @Body() userInfo:any) {  
    const filePath = path.join(process.cwd(),'..', 'data', 'users.json');
    const data = await readFile(filePath, 'utf-8');
    const users = JSON.parse(data);
    let user={
        id:users.length+1,
        name:userInfo.firstName + ' ' + userInfo.lastName ,
        email:userInfo.email,
        password:userInfo.password,
        balence:0,
        cards:[
            {
                id:1,
                number:"1234-5678-9876-5432",
                balence:0,
                cvv:"123"
            }  
            ,{
                id:2,
                number:"4321-8765-6789-2345",
                balence:0,
                cvv:"321"   
            } 
        ],
        transactions:[
            {
                id:1,
                type:"credit",
                amount:0,
                date:new Date().toISOString()
            }
        ]
    }
    users.push(user);
    await writeFile(filePath, JSON.stringify(users, null, 2), 'utf-8');

}
}
