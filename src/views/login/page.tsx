import React, { useState } from 'react';
import type { FormProps } from 'antd';
import './page.css';
import { Button, Form, Input, ConfigProvider, theme} from 'antd';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
// import { loginAuth } from '../../api/login';
import {useNavigate} from 'react-router-dom'

type FieldType = {
  username?: string;
  password?: string;
  remember?: string;
};

const App: React.FC = () => {
  const navigate = useNavigate()
  const [loginResult, setLoginResult] = useState('');
  const [loading, setLoading] = useState(false);
  const onFinish: FormProps<FieldType>['onFinish'] = (values) => {

    setLoading(true);
    setLoginResult('');
    navigate('/index');
    console.log(values)

    // loginAuth({
    //   username: values.username!,
    //   password: values.password!,
    // }).then((res) => {
    //   if(res.data.success){
    //     localStorage.setItem('access_token', res.data.access_token);
    //     localStorage.setItem('login_user', JSON.stringify(res.data.user));  
    //     navigate('/index');
    //   }else{
    //     setLoginResult(res.data.message || '登录失败');
    //   }
    // }).catch((err) => {
    //   console.log(err.response.data);
    //   setLoginResult(err.response.data.message || err.response.data.detail || '登录失败');
    // }).finally(() => {
    //   setLoading(false);
    // });
  };
  
  const onFinishFailed: FormProps<FieldType>['onFinishFailed'] = (errorInfo) => {
    console.log('Failed:', errorInfo);
  };
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: '#693BF0',
        },
      }}
    >
    <div className="loginPage">
      <div className="textpopuptop" style={{width: '30vw'}}>Fourier Arts</div>
      <Form
        name="login"
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 16 }}
        style={{ minWidth: '30vw',marginRight:'15vw'}}
        initialValues={{ username: 'fourier', password: 'fourier' }}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
      >
        <Form.Item<FieldType>
          label="账户"
          name="username"
          rules={[{ required: true, message: '请输入账户!' }]}
        >
          <Input prefix={<UserOutlined />} style={{width: '100%'}}/>
        </Form.Item>

        <Form.Item<FieldType>
          label="密码"
          name="password"
          rules={[{ required: true, message: '请输入密码!' }]}
        >
          <Input.Password prefix={<LockOutlined />} style={{width: '100%'}}/>
        </Form.Item>
        {loginResult && <div style={{color: 'red',textAlign: 'center'}}>{loginResult}</div>}
        <Form.Item label={null}>
          <Button style={{width: '100%'}} type="primary" htmlType="submit" loading={loading}>
            登录
          </Button>
        </Form.Item>
      </Form>
    </div>
    </ConfigProvider>
  );
};

export default App;
