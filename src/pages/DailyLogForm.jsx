import React, { useState, useEffect } from 'react';
import { Form, Button, Card, Spinner, Alert, Row, Col, Container } from 'react-bootstrap';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';
import { toast } from 'react-toastify';

const DailyLogForm = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    moodRating: '',
    anxietyLevel: '',
    sleepHours: '',
    sleepQuality: '',
    sleepDisturbances: '',
    physicalActivityType: '',
    physicalActivityDuration: '',
    socialInteractions: '',
    stressLevel: '',
    depressionSymptoms: '',
    anxietySymptoms: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [existingLog, setExistingLog] = useState(null);
  const [validated, setValidated] = useState(false);

  useEffect(() => {
    const checkExistingLog = async () => {
      try {
        const today = new Date().toISOString().split('T')[0];
        const response = await api.get('/logs', { params: { date: today } });
        if (response.data.length > 0) {
          setExistingLog(response.data[0]);
          setFormData(response.data[0]);
        }
      } catch (error) {
        console.error('Error checking existing log:', error);
      }
    };
    
    if (user) {
      checkExistingLog();
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name.endsWith('Rating') || 
              name.endsWith('Level') || 
              name.endsWith('Quality') || 
              name.endsWith('Interactions') ||
              name === 'sleepHours' ||
              name === 'physicalActivityDuration'
        ? value === '' ? value : parseInt(value)
        : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    
    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    setIsSubmitting(true);
    
    try {
      if (existingLog) {
        await api.put(`/logs/${existingLog.id}`, formData);
        toast.success('Log updated successfully!');
      } else {
        await api.post('/logs', formData);
        toast.success('Daily log submitted!');
        setExistingLog({ ...formData, id: 'new' });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error submitting log');
    } finally {
      setIsSubmitting(false);
    }
  };

  const RadioScale = ({ name, label, min = 1, max = 5, labels, required = true }) => (
    <Form.Group className="mb-4">
      <Form.Label className="fw-bold mb-3">
        {label}
        {required && <span className="text-danger"> *</span>}
      </Form.Label>
      <div className="d-flex justify-content-between mb-2">
        {Array.from({ length: max - min + 1 }, (_, i) => i + min).map((value) => (
          <Form.Check
            key={value}
            type="radio"
            inline
            name={name}
            id={`${name}-${value}`}
            value={value}
            checked={formData[name] === value}
            onChange={handleChange}
            label=""
            className="mx-1 flex-grow-1 text-center position-relative"
            required={required}
            isInvalid={validated && formData[name] === ''}
          />
        ))}
      </div>
      {validated && formData[name] === '' && (
        <Form.Control.Feedback type="invalid" className="d-block">
          Please select a value
        </Form.Control.Feedback>
      )}
      {labels && (
        <div className="d-flex justify-content-between small text-muted px-1">
          {labels.map((label, i) => (
            <span 
              key={i} 
              style={{ 
                width: `${100/(max-min+1)}%`, 
                textAlign: 'center',
                fontSize: '0.8rem'
              }}
            >
              {label}
            </span>
          ))}
        </div>
      )}
    </Form.Group>
  );

  return (
    <Container className="py-4">
      <Card className="shadow-sm border-0">
        <Card.Header className="bg-primary text-white text-center py-3">
          <h4 className="mb-1">{existingLog ? 'Update Your Daily Log' : 'Create New Daily Log'}</h4>
          <small className="d-block opacity-75">
            {new Date(formData.date).toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </small>
        </Card.Header>
        <Card.Body className="p-4">
          {existingLog && (
            <Alert variant="info" className="mb-4">
              You've already submitted a log for today. You can update it below.
            </Alert>
          )}
          
          <Form noValidate validated={validated} onSubmit={handleSubmit}>
            <div className="mb-4 p-3 bg-light rounded">
              <RadioScale
                name="moodRating"
                label="How was your mood today?"
                min={1}
                max={5}
                labels={['Very Sad', 'Sad', 'Neutral', 'Happy', 'Very Happy']}
              />
            </div>
            
            <div className="mb-4 p-3 bg-light rounded">
              <RadioScale
                name="anxietyLevel"
                label="Anxiety Level"
                min={1}
                max={5}
                labels={['None', 'Mild', 'Moderate', 'Severe', 'Extreme']}
              />
            </div>
            
            <div className="mb-4 p-3 bg-light rounded">
              <RadioScale
                name="stressLevel"
                label="Stress Level"
                min={1}
                max={5}
                labels={['None', 'Mild', 'Moderate', 'High', 'Very High']}
              />
            </div>
            
            <div className="mb-4 p-3 bg-light rounded">
              <Form.Group>
                <Form.Label className="fw-bold">Sleep Information</Form.Label>
                <Row className="mt-3">
                  <Col md={6}>
                    <Form.Label>
                      Sleep Hours
                      <span className="text-danger"> *</span>
                    </Form.Label>
                    <Form.Control
                      type="number"
                      name="sleepHours"
                      min="0"
                      max="24"
                      step="0.5"
                      value={formData.sleepHours}
                      onChange={handleChange}
                      className="mt-1"
                      required
                      isInvalid={validated && formData.sleepHours === ''}
                    />
                    <Form.Control.Feedback type="invalid">
                      Please enter sleep hours
                    </Form.Control.Feedback>
                  </Col>
                  <Col md={6}>
                    <Form.Label>
                      Sleep Quality
                      <span className="text-danger"> *</span>
                    </Form.Label>
                    <div className="mt-2">
                      <RadioScale
                        name="sleepQuality"
                        label=""
                        min={1}
                        max={5}
                        labels={['Very Poor', 'Poor', 'Fair', 'Good', 'Excellent']}
                      />
                    </div>
                  </Col>
                </Row>
                <Form.Label className="mt-3">
                  Sleep Disturbances
                  <span className="text-danger"> *</span>
                </Form.Label>
                <Form.Control
                  as="textarea"
                  rows={2}
                  name="sleepDisturbances"
                  value={formData.sleepDisturbances}
                  onChange={handleChange}
                  placeholder="Woke up frequently, nightmares, etc."
                  className="mt-1"
                  required
                  isInvalid={validated && formData.sleepDisturbances === ''}
                />
                <Form.Control.Feedback type="invalid">
                  Please describe any sleep disturbances
                </Form.Control.Feedback>
              </Form.Group>
            </div>
            
            <div className="mb-4 p-3 bg-light rounded">
              <Form.Group>
                <Form.Label className="fw-bold">Physical Activity</Form.Label>
                <Row className="mt-3">
                  <Col md={6}>
                    <Form.Label>
                      Activity Type
                      <span className="text-danger"> *</span>
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="physicalActivityType"
                      value={formData.physicalActivityType}
                      onChange={handleChange}
                      placeholder="e.g., Running, Yoga"
                      className="mt-1"
                      required
                      isInvalid={validated && formData.physicalActivityType === ''}
                    />
                    <Form.Control.Feedback type="invalid">
                      Please enter activity type
                    </Form.Control.Feedback>
                  </Col>
                  <Col md={6}>
                    <Form.Label>
                      Duration (minutes)
                      <span className="text-danger"> *</span>
                    </Form.Label>
                    <Form.Control
                      type="number"
                      name="physicalActivityDuration"
                      min="0"
                      value={formData.physicalActivityDuration}
                      onChange={handleChange}
                      className="mt-1"
                      required
                      isInvalid={validated && formData.physicalActivityDuration === ''}
                    />
                    <Form.Control.Feedback type="invalid">
                      Please enter duration
                    </Form.Control.Feedback>
                  </Col>
                </Row>
              </Form.Group>
            </div>
            
            <div className="mb-4 p-3 bg-light rounded">
              <RadioScale
                name="socialInteractions"
                label="Social Interactions"
                min={0}
                max={5}
                labels={['None', 'Very Few', 'Few', 'Some', 'Many', 'Very Many']}
              />
            </div>
            
            <div className="mb-4 p-3 bg-light rounded">
              <Form.Group>
                <Form.Label className="fw-bold">
                  Depression Symptoms
                  <span className="text-danger"> *</span>
                </Form.Label>
                <Form.Control
                  as="textarea"
                  rows={2}
                  name="depressionSymptoms"
                  value={formData.depressionSymptoms}
                  onChange={handleChange}
                  placeholder="List any depression symptoms you experienced today"
                  className="mt-2"
                  required
                  isInvalid={validated && formData.depressionSymptoms === ''}
                />
                <Form.Control.Feedback type="invalid">
                  Please describe any depression symptoms
                </Form.Control.Feedback>
              </Form.Group>
            </div>
            
            <div className="mb-4 p-3 bg-light rounded">
              <Form.Group>
                <Form.Label className="fw-bold">
                  Anxiety Symptoms
                  <span className="text-danger"> *</span>
                </Form.Label>
                <Form.Control
                  as="textarea"
                  rows={2}
                  name="anxietySymptoms"
                  value={formData.anxietySymptoms}
                  onChange={handleChange}
                  placeholder="List any anxiety symptoms you experienced today"
                  className="mt-2"
                  required
                  isInvalid={validated && formData.anxietySymptoms === ''}
                />
                <Form.Control.Feedback type="invalid">
                  Please describe any anxiety symptoms
                </Form.Control.Feedback>
              </Form.Group>
            </div>
            
            <div className="mb-4 p-3 bg-light rounded">
              <Form.Group>
                <Form.Label className="fw-bold">
                  Additional Notes
                  <span className="text-danger"> *</span>
                </Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Any other observations about your mental health today"
                  className="mt-2"
                  required
                  isInvalid={validated && formData.notes === ''}
                />
                <Form.Control.Feedback type="invalid">
                  Please add any additional notes
                </Form.Control.Feedback>
              </Form.Group>
            </div>
            
            <div className="d-grid mt-4">
              <Button
                variant="primary"
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="py-2 fw-bold"
              >
                {isSubmitting ? (
                  <>
                    <Spinner as="span" animation="border" size="sm" className="me-2" />
                    {existingLog ? 'Updating...' : 'Submitting...'}
                  </>
                ) : (
                  existingLog ? 'Update Log' : 'Submit Daily Log'
                )}
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default DailyLogForm;