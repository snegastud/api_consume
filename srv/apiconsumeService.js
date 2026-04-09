const cds=require('@sap/cds');
const axios=require('axios');

module.exports=cds.service.impl(function(){
    
    this.on ('getstate',async (req)=>{

        const {stateCode} =req.data;

        console.log(req.data);

        if(!stateCode){
            return req.error("stateCode is required");
        }
      
        try{

            console.log('call the external api here.');

            const response =await axios.get(`https://api.countrystatecity.in/v1/countries/${stateCode}/states`,
                {
                    headers:{
                        'X-CSCAPI-KEY':"59b26accbf3a038e7b55dc0b2d99bddba581ac2bdbd0fad556ef1970947c0fe9"

                    }
                }

            );
            console.log("return the api response");
            console.log(JSON.stringify(response.data));

            const data=response.data;

            if(!data || data.length===0){

                return req.error(404,'state not found');
            }

            console.log(data[0]);

           const result=data.map(x=>({
              name:x.name,
              latitude: x.latitude, 
              longitude: x.longitude

           }));
           console.log(result);
           return result;


        }
        catch(error){
            console.log(error.message);
            return req.error(500,"Internal server error ")

        }
    });

});