import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Card, Form, Input, Layout, List, Typography } from 'antd';
import { Content, Footer, Header } from 'antd/es/layout/layout';
import { useMemo } from 'react';
import useContactsReducer, { ContactsState } from './hooks/useContactsReducer';

const generateWhatsappLinks = (state: ContactsState): string[] => {
  return state.contacts.map((contact) => contact.phone ? `https://api.whatsapp.com/send?phone=${encodeURI(contact.phone)}&text=${encodeURI(state.message?.replace(/\[NAME\]/g, contact?.name || ''))}` : '').filter(cur => !!cur);
}

const App = () => {
  const [contactsState, dispatch] = useContactsReducer();

  const links = useMemo(() => generateWhatsappLinks(contactsState), [contactsState]);

  return (
    <Layout style={{
      backgroundColor: '#f6ffed',
      height: '100%',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
    }}>
      <Header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#d9f7be',
          height: 'auto',
          padding: 10,
          width: '100%',
        }}
      >
        <Typography.Title level={2} style={{ margin: 0 }}>
          Bulk Whatsapp link generator
        </Typography.Title>
      </Header>
      <Content
        style={{
          padding: 20,
          width: '100%',
          overflow: 'auto',
          flex: 1,
        }}
      >
        <div style={{
          maxWidth: 800,
          display: 'flex',
          flexDirection: 'column',
          justifySelf: 'center',
          gap: 10,
          width: '100%',
        }}>
          <Card title="Message to send">
            <Form.Item
              label="Message"
              name="message"
              tooltip="You can use variable [NAME] to use name of contact in message."
            >
              <Input.TextArea
                value={contactsState.message}
                onChange={(e) => dispatch({ type: 'set-message', payload: e.currentTarget.value })}
                autoSize={{ minRows: 2, maxRows: 4 }}
              />
            </Form.Item>
          </Card>
          <Card
            title="Phone numbers and names"
            styles={{ body: { display: 'flex', flexDirection: 'column', gap: 10, justifyContent: 'center' } }}
          >
            {contactsState.contacts.map((contact, index) => (
              <Form layout='inline' key={index} style={{ justifyContent: 'center' }}>
                <Form.Item
                  label="Name"
                  name="name"
                >
                  <Input
                    value={contact.name}
                    onChange={(e) => dispatch({ type: 'edit-contact', payload: { index, contact: { ...contact, name: e.currentTarget.value } } })}
                  />
                </Form.Item>
                <Form.Item
                  label="Phone"
                  name="phone"
                >
                  <Input
                    value={contact.phone}
                    onChange={(e) => dispatch({ type: 'edit-contact', payload: { index, contact: { ...contact, phone: e.currentTarget.value } } })}
                  />
                </Form.Item>
                <Form.Item>
                  <Button
                    shape='circle'
                    type='primary'
                    icon={<PlusOutlined />}
                    onClick={() => dispatch({ type: 'add-contact' })}
                  />
                </Form.Item>
                <Form.Item>
                  <Button
                    shape='circle'
                    danger
                    icon={<DeleteOutlined />}
                    onClick={() => dispatch({ type: 'remove-contact', payload: index })}
                  />
                </Form.Item>
              </Form>
            ))}
          </Card>
          <Card title="Generated links">
            <List
              bordered
              dataSource={links}
              renderItem={(link) => (
                <List.Item>
                  <Typography.Link href={link} target='_blank'>{link}</Typography.Link>
                </List.Item>
              )}
            />
          </Card>
        </div>
      </Content>
      <Footer
        style={{ textAlign: 'center', width: '100%', backgroundColor: '#d9f7be' }}>
        Developed by <Typography.Link href="https://github.com/ferreirasara" target='_blank'>Sara F</Typography.Link>
      </Footer>
    </Layout>
  )
}

export default App
