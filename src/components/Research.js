import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import './Research.css'; // For custom styling
import researchBackground from '../assets/research-background.jpg'; // Assuming a background image

const researchPapers = [
  {
    id: 1,
    title: 'Koli-V1: A hybrid u-net encoder with residual squeez and excitation and spatial attention for brain tumor classification',
    authors: 'Shivam Koli',
    publication: 'Computational Algorithms and Numerical Dimensions',
    link: 'https://doi.org/10.22105/cand.2025.511272.1194', // Replace with actual link to the paper
    abstract: 'Brain tumor classification is a critical task in medical imaging, playing a vital role in accurate diagnosis and effective treatment planning. However, conventional deep learning models—such as Convolutional Neural Networks (CNNs) and U-Net variants—often face limitations in capturing discriminative features from complex MRI scans. In this paper, we propose Koli-V1, a novel hybrid U-Net encoder architecture that integrates Residual Squeeze-and-Excitation (SE) blocks and a Spatial Attention mechanism. This dual-attention design enhances feature representation by emphasizing clinically relevant regions while suppressing less informative areas. We evaluate Koli-V1 on a benchmark brain tumor dataset, where it demonstrates improved classification accuracy and generalization compared to state-of-the-art methods. These results highlight the effectiveness of combining channel-wise and spatial attention for medical image analysis.'
  },
  {
    id: 2,
    title: 'Shree-L1: A dynamic CNN architecture for efficient tumor classification in medical imaging',
    authors: 'Shivam Koli',
    publication: 'Big Data and Computing Visions',
    link: 'https://doi.org/10.22105/bdcv.2024.491412.1219', // Replace with actual link to the paper
    abstract: 'Brain tumor classification is a crucial task in medical imaging for early diagnosis. In this paper, we propose a novel deep learning architecture, Shree-L1, designed for efficient brain tumor classification. Our architecture utilizes dynamic downscaling and upscaling blocks for enhanced feature extraction and regularization. We evaluate the model on a publicly available brain tumor dataset, achieving state-of-the-art results in terms of classification accuracy and computational efficiency. Our method provides an effective approach for tumor detection, with potential applications in clinical settings.'
  },
  // Add more research papers here
];

function Research() {
  return (
    <section id="research" className="py-5" style={{ backgroundImage: `url(${researchBackground})`, backgroundSize: 'cover', backgroundPosition: 'center', minHeight: '100vh' }}>
      <Container>
        <h2 className="text-center mb-4 text-white">Research Papers</h2>
        <Row>
          {researchPapers.map((paper) => (
            <Col md={12} key={paper.id} className="mb-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Card className="research-card">
                  <Card.Body>
                    <Card.Title>{paper.title}</Card.Title>
                    <Card.Subtitle className="mb-2 text-muted">{paper.authors}</Card.Subtitle>
                    <Card.Subtitle className="mb-3 text-muted"><em>{paper.publication}</em></Card.Subtitle>
                    <Card.Text className="abstract-text">
                      <strong>Abstract:</strong> {paper.abstract}
                    </Card.Text>
                    <a href={paper.link} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                      Read Paper
                    </a>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Research;