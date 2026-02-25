import React from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { useForm } from 'react-hook-form';

import testActions from '../../../store/actions/test'


import { 
    Aside,
    Container, 
    Footer, 
    Header, 
    Layout, 
    Main,
    DropDown,
    Wrapper 
} from './style';

import Sidebar from './utils/navItem/SideBar';
import style from './form.module.css';
import { applySpec } from 'ramda';


export const GameEngineInterface = ({
    page,
    menu,
    pageSet
}) => {

    const { register, handleSubmit } = useForm();
    const onSubmit = data => {
        console.log(data)
    };

    return (
            <Container>
                <Layout>
                    <Header></Header>
                    <Aside>
                        <Sidebar menu={menu} />
                    </Aside>
                    <Main>
                        <h1>{page.title}</h1>
                        <div className={style.layoutMain}>
                            <div className={style.layoutContent}>
                                <div className={style.pGrid}>
                                    <div className={style.pCol12}>
                                        <div className={style.card}>
                                            <h5 className={style.h5}>{page.name}</h5>
                                            <form onSubmit={handleSubmit(onSubmit)}>
                                                <input className={`${style.pComponent} ${style.pInputtext}`} {...register("firstName")} />
                                                <DropDown  {...register("gender")}>
                                                    <option value="female">female</option>
                                                    <option value="male">male</option>
                                                    <option value="other">other</option>
                                                </DropDown>
                                                <input className={`${style.pComponent} ${style.pButton}`} type="submit" />
                                            </form>
                                        </div>
                                    </div>

                                </div>
                            </div>

                        </div>

                    </Main>
                    <Footer></Footer>
                </Layout>
            </Container>
    )
}

GameEngineInterface.propTypes = {
   
}

const mapStateToProps = applySpec({
    page: path(['test', 'page']),
    menu: path(['test', 'menu']),
})

const mapDispatchToProps = {
    pageSet: testActions.page.set
}

export default connect(mapStateToProps, mapDispatchToProps)(GameEngineInterface)
