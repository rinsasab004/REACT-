import React from 'react'
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';


function Home() {
    return (
        <div>
            <Row>
                <Col className='bg-info'>1 of 1</Col>
                <Col className='bg-success'>1 of 1</Col>
                <Col className='bg-warning'>1 of 1</Col>
            </Row>
        </div>
    )
}

export default Home