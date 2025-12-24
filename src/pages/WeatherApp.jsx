import React, { useState } from 'react'
import axios from 'axios'
import { Url } from '../api/url'
import { Container, Row, Col, Card, Form, Button, InputGroup, Spinner, Alert } from 'react-bootstrap'

const WeatherApp = () => {
  const [city, setCity] = useState("")
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const fetchWeather = async () => {
    if (!city) {
      setError("Please enter city name")
      return
    }

    setLoading(true)
    setError("")
    setWeather(null)

    try {
      const res = await axios.get(`${Url}&q=${city}`)
      setWeather(res.data)
    } catch (err) {
      setError("City not found")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container className="mt-5">
      <Row className="justify-content-center">
        <Col md={5}>
          <Card className="shadow-lg text-center">
            <Card.Body>

              <Card.Title className="mb-4 fs-3">
                Weather App
              </Card.Title>

              <InputGroup className="mb-3">
                <Form.Control
                  placeholder="Enter city name"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
                <Button variant="primary" onClick={fetchWeather}>
                  Search
                </Button>
              </InputGroup>

              {loading && (
                <Spinner animation="border" variant="primary" />
              )}

              {error && (
                <Alert variant="danger" className="mt-3">
                  {error}
                </Alert>
              )}

              {weather && (
                <div className="mt-4">
                  <h4>{weather.name}</h4>
                  <h1>{Math.round(weather.main.temp)}°C</h1>
                  <p className="text-capitalize">
                    {weather.weather[0].description}
                  </p>
                  <img
                    src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                    alt="weather icon"
                  />
                </div>
              )}

            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default WeatherApp
