import React from 'react'
import { connect } from 'react-redux'
import { useForm } from 'react-hook-form';
import { applySpec, path } from 'ramda';

import testActions from '../../../../store/actions/test'

import {
    XCircleIcon,
  } from '@heroicons/react/outline';

import {
    Aside,
    Container,
    Footer,
    Header,
    Layout,
    Main,
    FormContainer,
    FormHeader,
    FormRow,
    Col25,
    Col75,
    FormSelect,
    FormInputText,
    FormInputSubmit,
    FormLabel,
    DropDown,
    DropDownGroup,
} from '../style';

import Sidebar from '../utils/navItem/SideBar';
import style from '../form.module.css';



export const InitializePlayer = ({
    page,
    menu,
    pageSet,
    testSet,
}) => {

    const { register, handleSubmit } = useForm();
    const onSubmit = data => console.log(data);

    return (
        <Container>
            <Layout>
                <Header>
                    <XCircleIcon style={{width: '44px', height: '44px'}} onClick={() => testSet(false)}/>
                </Header>
                <Aside>
                    <Sidebar menu={menu} />
                </Aside>
                <Main>
                    <FormContainer>
                        <FormHeader> {page.title}</FormHeader>
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <FormRow>
                                <Col25><FormLabel>Table Id</FormLabel></Col25>
                                <Col75><FormInputText  {...register("tableID")} defaultValue="228000" /></Col75>
                            </FormRow>
                            <FormRow>
                                <Col25><FormLabel>Limit Id</FormLabel></Col25>
                                <Col75>
                                    <DropDown  {...register("limitId")}>
                                        <DropDownGroup> 
                                            <option value="100">100</option>
                                            <option value="200">200</option>
                                            <option value="300">300</option>
                                        </DropDownGroup>

                                    </DropDown>
                                </Col75>
                            </FormRow>
                            <FormRow hidden>
                                <Col25><FormLabel>Session Currency</FormLabel></Col25>
                                <Col75><FormInputText  {...register("SessionCurrency")} defaultValue="INR" /></Col75>
                            </FormRow>
                            <FormRow hidden>
                                <Col25><FormLabel>Current Player Token</FormLabel></Col25>
                                <Col75><FormInputText  {...register("CurrentPlayerToken")} defaultValue="e6783e3d-9e7e-4062-9816-a29a82f61307" /></Col75>

                            </FormRow>
                            <FormRow hidden>
                                <Col25><FormLabel>Destination</FormLabel></Col25>
                                <Col75><FormInputText  {...register("destination")} defaultValue="gameEngine" /></Col75>

                            </FormRow>
                            <FormRow>
                                <Col25><FormLabel>Game Type</FormLabel></Col25>
                                <Col75><FormInputText  {...register("gameType")} defaultValue="38" /></Col75>

                            </FormRow>
                            <FormRow>
                                <Col25><FormLabel>Language</FormLabel></Col25>
                                <Col75><FormInputText  {...register("Language")} defaultValue="ENGLISH" /></Col75>

                            </FormRow>
                            <FormRow hidden>
                                <Col25><FormLabel>Client IP</FormLabel></Col25>
                                <Col75><FormInputText  {...register("ClientIp")} defaultValue="127.0.0.1" /></Col75>

                            </FormRow>
                            <FormRow hidden>
                                <Col25><FormLabel>Client Id</FormLabel></Col25>
                                <Col75><FormInputText  {...register("ClientId")} defaultValue="10287000|Guest|228000" /></Col75>

                            </FormRow>
                            <FormRow>
                                <Col25><FormLabel>Nickname</FormLabel></Col25>
                                <Col75><FormInputText  {...register("Nickname")} defaultValue="Guest" /></Col75>

                            </FormRow>
                            <FormRow hidden>
                                <Col25><FormLabel>Operator Id</FormLabel></Col25>
                                <Col75><FormInputText  {...register("OperatorID")} defaultValue={10287000} /></Col75>

                            </FormRow>
                            <FormRow hidden>
                                <Col25><FormLabel>ClientType</FormLabel></Col25>
                                <Col75><FormInputText  {...register("clientType")} defaultValue="html" /></Col75>

                            </FormRow>

                            <FormRow>
                                <FormInputSubmit type="submit"/>
                            </FormRow>
                        </form>
                    </FormContainer>
                </Main>
                <Footer>
                    {/* Add here <HBar> menu->Downlink */}
                </Footer>
            </Layout>
        </Container>
    )
}

const mapStateToProps = applySpec({
    page: path(['test', 'page']),
    menu: path(['test', 'menu']),
})

const mapDispatchToProps = {
    testSet: testActions.test.set,
    pageSet: testActions.page.set
}

export default connect(mapStateToProps, mapDispatchToProps)(InitializePlayer)
