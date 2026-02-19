import { useState } from "react";
import { Form, FormGroup, Label, Input, Button, Card, CardBody, CardHeader } from "reactstrap";

export default function Register(){
  const initialValues={
    ad:"",
    soyad:"",
    email:"",
    password:"",
  };
  const[formData, setFormData] = useState(initialValues);


  const handleChange = (event) => {
    const {name, value} = event.target;
    setFormData({...formData ,[name]: value})
  };

  const handlesubmit = (event) => {
    event.preventDefault();
  };

 return ( 
    <>
        <Card>
            <CardBody>
                <CardHeader>
                    Kayıt Sayfası
                </CardHeader>
                <Form onSubmit={handlesubmit}>
                    <FormGroup>
                    <Label for="exampleAd">
                      Ad:
                    </Label>
                    <Input
                      id="exampleAd"
                      name="ad"
                      placeholder="Ad"
                      type="text"
                      onChange={handleChange}
                      value={formData.ad}
                    />
                  </FormGroup>
                    <FormGroup>
                    <Label for="exampleSoyad">
                      Soyad:
                    </Label>
                    <Input
                      id="exampleSoyad"
                      name="soyad"
                      placeholder="Soyad"
                      type="text"
                      onChange={handleChange}
                      value={formData.soyad}
                    />
                  </FormGroup>
                  <FormGroup>
                    <Label for="exampleEmail">
                      Email
                    </Label>
                    <Input
                      id="exampleEmail"
                      name="email"
                      placeholder="Email"
                      type="email"
                      onChange={handleChange}
                      value={formData.email}
                    />
                  </FormGroup>
                  <FormGroup>
                    <Label for="examplePassword">
                      Password
                    </Label>
                    <Input
                      id="examplePassword"
                      name="password"
                      placeholder="Password"
                      type="password"
                      onChange={handleChange}
                      value={formData.password}
                    />
                  </FormGroup>
                  <Button>
                    Kayıt ol
                  </Button>
                </Form>
            </CardBody>    
        </Card>
    </>
 )
}